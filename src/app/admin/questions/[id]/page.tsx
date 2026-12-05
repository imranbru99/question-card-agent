import { notFound } from "next/navigation";
import { Flash } from "@/components/bits";
import { QuestionForm } from "@/components/question-form";
import { prisma } from "@/lib/db";
import { retireQuestion, saveQuestion } from "@/server/question-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Edit question" };

export default async function EditQuestionPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string }>;
}) {
  await requirePermission("questions.write");
  const { id } = await params;
  const query = await searchParams;
  const question = await prisma.question.findUnique({
    where: { id },
    include: { author: true, _count: { select: { attempts: true } } },
  });
  if (!question) notFound();
  return (
    <div className="stack">
      <div>
        <p className="kicker">{question.subject}</p>
        <h1>Edit card</h1>
        <p className="muted">
          {question._count.attempts} attempts already store the answer from the moment they were turned in. Author:{" "}
          {question.author?.name || "Former account"}.
        </p>
      </div>
      <Flash saved={query.saved} />
      <QuestionForm
        action={saveQuestion}
        submit="Save card"
        question={{
          id: question.id,
          subject: question.subject,
          prompt: question.prompt,
          answer: question.answer,
          active: question.active,
        }}
      />
      {question.active ? (
        <form action={retireQuestion}>
          <input type="hidden" name="id" value={question.id} />
          <button className="btn btn-ghost" type="submit">
            Take this card off the board
          </button>
        </form>
      ) : null}
    </div>
  );
}
