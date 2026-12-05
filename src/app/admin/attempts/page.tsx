import { formatWhen } from "@/lib/format";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export const metadata = { title: "All attempts" };

export default async function AdminAttemptsPage() {
  await requirePermission("attempts.read.all");
  const attempts = await prisma.attempt.findMany({
    include: { user: true, question: true },
    orderBy: { createdAt: "asc" },
  });
  return (
    <div className="stack">
      <div>
        <p className="kicker">Attempts</p>
        <h1>Every card turned in</h1>
      </div>
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>When</th>
              <th>Learner</th>
              <th>Question</th>
              <th>Typed</th>
              <th>Expected</th>
              <th>Result</th>
            </tr>
          </thead>
          <tbody>
            {attempts.map((attempt) => (
              <tr key={attempt.id}>
                <td>{formatWhen(attempt.createdAt)}</td>
                <td>{attempt.user.email}</td>
                <td>{attempt.question.prompt}</td>
                <td>{attempt.typed}</td>
                <td>{attempt.expected}</td>
                <td className={attempt.matched ? "ok" : "bad"}>{attempt.matched ? "Exact match" : "Not a match"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
