import { writeAudit } from "@/lib/audit";
import { prisma } from "@/lib/db";
import { fileScores, parseScorePayload } from "@/lib/score";

async function runJob(type: string, payload: string, actorId: string | null) {
  if (type !== "SCORE") {
    throw new Error(`No handler is registered for job type ${type}.`);
  }
  const parsed = parseScorePayload(payload);
  const line = await fileScores(parsed.userId);
  await writeAudit(actorId, "score.file", "ScoreFiling", parsed.userId ?? null, `SCORE filed ${line}`);
  return line;
}

export async function enqueueScore(userId: string | undefined, createdById: string | null) {
  const pending = await prisma.job.findMany({
    where: { type: "SCORE", status: "pending" },
    select: { id: true, payload: true },
  });
  const duplicate = pending.some((job) => {
    try {
      const parsed = JSON.parse(job.payload) as { userId?: string };
      return (parsed.userId || "") === (userId || "");
    } catch {
      return false;
    }
  });
  if (duplicate) return null;

  return prisma.job.create({
    data: {
      type: "SCORE",
      payload: JSON.stringify(userId ? { userId } : {}),
      status: "pending",
      runAt: new Date(),
      createdById,
    },
  });
}

export async function processDueJobs(now = new Date()) {
  const due = await prisma.job.findMany({
    where: { status: "pending", runAt: { lte: now } },
    orderBy: { runAt: "asc" },
    take: 25,
  });
  const summary = { processed: 0, completed: 0, failed: 0 };

  for (const job of due) {
    const locked = await prisma.job.updateMany({
      where: { id: job.id, status: "pending" },
      data: { status: "processing", attempts: { increment: 1 } },
    });
    if (locked.count === 0) continue;
    summary.processed += 1;
    try {
      const result = await runJob(job.type, job.payload, job.createdById);
      await prisma.job.update({
        where: { id: job.id },
        data: { status: "completed", result: result.slice(0, 4000), lastError: "" },
      });
      summary.completed += 1;
    } catch (error) {
      const message = error instanceof Error ? error.message : "Job failed";
      await prisma.job.update({
        where: { id: job.id },
        data: { status: "failed", lastError: message.slice(0, 1000) },
      });
      summary.failed += 1;
    }
  }

  return summary;
}
