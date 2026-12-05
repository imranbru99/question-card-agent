import { formatWhen } from "@/lib/format";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Scores" };

export default async function ScoresPage() {
  await requirePermission("scores.read");
  const filings = await prisma.scoreFiling.findMany({
    include: { user: true },
    orderBy: { filedAt: "desc" },
  });
  return (
    <div className="stack">
      <div>
        <p className="kicker">Scores</p>
        <h1>Filed lines</h1>
        <p>Each line is correct of attempted, then the whole percent.</p>
      </div>
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>Learner</th>
              <th>Line</th>
              <th>Correct</th>
              <th>Attempted</th>
              <th>Percent</th>
              <th>Filed</th>
            </tr>
          </thead>
          <tbody>
            {filings.map((filing) => (
              <tr key={filing.id}>
                <td>{filing.user.email}</td>
                <td>{filing.line}</td>
                <td>{filing.correct}</td>
                <td>{filing.attempted}</td>
                <td>{filing.percent}</td>
                <td>{formatWhen(filing.filedAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
