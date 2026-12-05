import { prisma } from "@/lib/db";
import { scoreEnabled } from "@/lib/settings";

export const SEEDED_LINE = "3 of 4, 75 percent.";

export function answersMatch(typed: string, expected: string) {
  return typed.trim().toLowerCase() === expected.trim().toLowerCase();
}

export function scoreCounts(correct: number, attempted: number) {
  const safeAttempted = Math.max(0, Math.floor(attempted));
  const safeCorrect = Math.min(Math.max(0, Math.floor(correct)), safeAttempted);
  const percent = safeAttempted === 0 ? 0 : Math.round((safeCorrect / safeAttempted) * 100);
  const line = `${safeCorrect} of ${safeAttempted}, ${percent} percent.`;
  return { correct: safeCorrect, attempted: safeAttempted, percent, line };
}

export function tallyAttempts(rows: Array<{ typed: string; expected: string }>) {
  const attempted = rows.length;
  const correct = rows.filter((row) => answersMatch(row.typed, row.expected)).length;
  return scoreCounts(correct, attempted);
}

export function parseScorePayload(payload: string): { userId?: string } {
  if (!payload.trim()) return {};
  let parsed: unknown;
  try {
    parsed = JSON.parse(payload);
  } catch {
    throw new Error("SCORE payload must be JSON.");
  }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new Error("SCORE payload must be an object.");
  }
  const userId = (parsed as { userId?: unknown }).userId;
  if (userId == null || userId === "") return {};
  if (typeof userId !== "string" || userId.length > 80) {
    throw new Error("SCORE userId must be a string.");
  }
  return { userId };
}

export async function fileScores(userId?: string) {
  const enabled = await scoreEnabled();
  if (!enabled) {
    return "scoreEnabled is off. Stored lines were left as filed.";
  }

  const users = userId
    ? await prisma.user.findMany({ where: { id: userId } })
    : await prisma.user.findMany({
        where: { attempts: { some: {} } },
        orderBy: { email: "asc" },
      });

  if (userId && users.length === 0) {
    throw new Error("That learner is not on the desk.");
  }

  const lines: string[] = [];
  for (const user of users) {
    const attempts = await prisma.attempt.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "asc" },
    });
    for (const attempt of attempts) {
      const matched = answersMatch(attempt.typed, attempt.expected);
      if (matched !== attempt.matched) {
        await prisma.attempt.update({ where: { id: attempt.id }, data: { matched } });
      }
    }
    const tally = tallyAttempts(attempts);
    await prisma.scoreFiling.upsert({
      where: { userId: user.id },
      update: {
        correct: tally.correct,
        attempted: tally.attempted,
        percent: tally.percent,
        line: tally.line,
        filedAt: new Date(),
      },
      create: {
        userId: user.id,
        correct: tally.correct,
        attempted: tally.attempted,
        percent: tally.percent,
        line: tally.line,
      },
    });
    if (user.notifyOnScore) {
      await prisma.notification.create({
        data: {
          userId: user.id,
          title: "Score filed",
          body: `SCORE filed ${tally.line} A match is the whole answer after trim, compared without regard to letter case. Question Card does not invent questions.`,
        },
      });
    }
    lines.push(tally.line);
  }

  if (lines.length === 0) return "SCORE found no attempts to file.";
  if (lines.length === 1) return lines[0];
  return lines.join("\n");
}
