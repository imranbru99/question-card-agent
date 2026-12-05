import { formatWhen } from "@/lib/format";
import { prisma } from "@/lib/db";
import { tallyAttempts } from "@/lib/score";
import { scoreEnabled } from "@/lib/settings";
import { requireUser } from "@/server/session";

export const metadata = { title: "Filed" };

export default async function FiledPage() {
  const user = await requireUser();
  const [filing, attempts, enabled] = await Promise.all([
    prisma.scoreFiling.findUnique({ where: { userId: user.id } }),
    prisma.attempt.findMany({ where: { userId: user.id } }),
    scoreEnabled(),
  ]);
  const live = tallyAttempts(attempts);
  return (
    <div className="stack">
      <div>
        <p className="kicker">Filed</p>
        <h1>{filing?.line || "No line filed yet"}</h1>
        <p className="muted">Filed {formatWhen(filing?.filedAt)}. Live tally if SCORE ran now: {live.line}</p>
      </div>
      {!enabled ? (
        <p className="banner warn">scoreEnabled is off. The next job will leave this sentence where it is.</p>
      ) : (
        <p className="banner">scoreEnabled is on. A queued SCORE job will replace this sentence with the live tally.</p>
      )}
      <dl className="meta">
        <div>
          <dt>Correct</dt>
          <dd>{filing?.correct ?? "—"}</dd>
        </div>
        <div>
          <dt>Attempted</dt>
          <dd>{filing?.attempted ?? "—"}</dd>
        </div>
        <div>
          <dt>Percent</dt>
          <dd>{filing ? `${filing.percent} percent` : "—"}</dd>
        </div>
      </dl>
    </div>
  );
}
