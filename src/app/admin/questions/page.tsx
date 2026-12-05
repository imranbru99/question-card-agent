import { Flash } from "@/components/bits";
import { prisma } from "@/lib/db";

export const metadata = { title: "Questions" };

export default async function AdminQuestionsPage({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const query = await searchParams;
  const questions = await prisma.question.findMany({
    include: { author: true, _count: { select: { attempts: true } } },
    orderBy: { createdAt: "asc" },
  });
  return (
    <div className="stack">
      <div className="split">
        <div>
          <p className="kicker">Questions</p>
          <h1>The board</h1>
          <p>Staff may add a question and one correct answer.</p>
        </div>
        <a className="btn" href="/admin/questions/new">
          Add a question
        </a>
      </div>
      <Flash saved={query.saved} />
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>Subject</th>
              <th>Question</th>
              <th>Answer</th>
              <th>Attempts</th>
              <th>On board</th>
              <th>Author</th>
            </tr>
          </thead>
          <tbody>
            {questions.map((question) => (
              <tr key={question.id}>
                <td>{question.subject}</td>
                <td>
                  <a href={`/admin/questions/${question.id}`}>{question.prompt}</a>
                </td>
                <td>{question.answer}</td>
                <td>{question._count.attempts}</td>
                <td>{question.active ? "Yes" : "No"}</td>
                <td>{question.author?.name || "Former account"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
