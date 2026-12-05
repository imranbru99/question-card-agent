import { formatWhen } from "@/lib/format";
import { prisma } from "@/lib/db";
import { requireUser } from "@/server/session";

export const metadata = { title: "Attempts" };

export default async function AttemptsPage() {
  const user = await requireUser();
  const attempts = await prisma.attempt.findMany({
    where: { userId: user.id },
    include: { question: true },
    orderBy: { createdAt: "asc" },
  });
  return (
    <div className="stack">
      <div>
        <p className="kicker">Attempts</p>
        <h1>Cards you turned in</h1>
      </div>
      {attempts.length === 0 ? <p className="empty">You have not turned in a card yet.</p> : null}
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>When</th>
              <th>Question</th>
              <th>Typed</th>
              <th>Stored</th>
              <th>Result</th>
            </tr>
          </thead>
          <tbody>
            {attempts.map((attempt) => (
              <tr key={attempt.id}>
                <td>{formatWhen(attempt.createdAt)}</td>
                <td>
                  <a href={`/questions/${attempt.questionId}`}>{attempt.question.prompt}</a>
                </td>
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
