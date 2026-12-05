import { ChalkCard } from "@/components/bits";
import { prisma } from "@/lib/db";
import { tallyAttempts } from "@/lib/score";
import { scoreEnabled } from "@/lib/settings";
import { requireUser } from "@/server/session";

export const metadata = { title: "Today" };

export default async function DashboardPage() {
  const user = await requireUser();
  const [attempts, filing, openCount, enabled] = await Promise.all([
    prisma.attempt.findMany({ where: { userId: user.id }, orderBy: { createdAt: "asc" } }),
    prisma.scoreFiling.findUnique({ where: { userId: user.id } }),
    prisma.question.count({
      where: { active: true, attempts: { none: { userId: user.id } } },
    }),
    scoreEnabled(),
  ]);
  const live = tallyAttempts(attempts);
  return (
    <div className="stack">
      <div>
        <p className="kicker">{user.name}</p>
        <h1>Today on the board</h1>
        <p className="muted">
          {user.role === "USER"
            ? "Turn in a card. The filed line updates when SCORE runs."
            : "You can answer a card as yourself, and the admin desk is open for the room."}
        </p>
      </div>
      {!enabled ? (
        <p className="banner warn">
          scoreEnabled is off. Stored lines stay as filed. A new answer still shows Exact match or Not a match on the card.
        </p>
      ) : null}
      <section className="stats">
        <article className="stat">
          <strong>{filing?.line || "Not filed yet"}</strong>
          Last SCORE line
        </article>
        <article className="stat">
          <strong>{live.line}</strong>
          If SCORE ran now
        </article>
        <article className="stat">
          <strong>{attempts.length}</strong>
          Turned in
        </article>
        <article className="stat">
          <strong>{openCount}</strong>
          Still open
        </article>
      </section>
      <ChalkCard
        subject="Filed"
        prompt={filing?.line || "No line has been filed for this account yet."}
        written={enabled ? "scoreEnabled is on" : "scoreEnabled is off"}
      />
      <p className="link-row">
        <a className="btn" href="/questions">
          Open the board
        </a>
        <a className="btn btn-ghost" href="/filed">
          Read the filing
        </a>
      </p>
    </div>
  );
}
