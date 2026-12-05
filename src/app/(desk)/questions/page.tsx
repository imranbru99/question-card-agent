import { prisma } from "@/lib/db";
import { requireUser } from "@/server/session";

export const metadata = { title: "Board" };

export default async function BoardPage() {
  const user = await requireUser();
  const questions = await prisma.question.findMany({
    where: { active: true },
    orderBy: { createdAt: "asc" },
    include: { attempts: { where: { userId: user.id } } },
  });
  return (
    <div className="stack">
      <div>
        <p className="kicker">Board</p>
        <h1>Cards waiting and cards turned in</h1>
        <p>The correct answer stays hidden until you turn the card in.</p>
      </div>
      <ul className="stack-list">
        {questions.map((question) => {
          const attempt = question.attempts[0];
          return (
            <li key={question.id}>
              <article className="panel">
                <p className="muted small">{question.subject}</p>
                <h2>
                  <a href={`/questions/${question.id}`}>{question.prompt}</a>
                </h2>
                <p className={attempt ? (attempt.matched ? "ok" : "bad") : "muted"}>
                  {attempt ? (attempt.matched ? "Exact match" : "Not a match") : "Open"}
                </p>
              </article>
            </li>
          );
        })}
      </ul>
      {questions.length === 0 ? <p className="empty">No active cards are on the board.</p> : null}
    </div>
  );
}
