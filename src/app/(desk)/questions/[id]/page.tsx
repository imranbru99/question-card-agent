import { notFound } from "next/navigation";
import { ChalkCard, Flash } from "@/components/bits";
import { AnswerForm } from "@/components/answer-form";
import { prisma } from "@/lib/db";
import { submitAnswer } from "@/server/question-actions";
import { requireUser } from "@/server/session";

export const metadata = { title: "Card" };

export default async function QuestionPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string }>;
}) {
  const user = await requireUser();
  const { id } = await params;
  const query = await searchParams;
  const question = await prisma.question.findUnique({ where: { id } });
  if (!question) notFound();
  const attempt = await prisma.attempt.findUnique({
    where: { userId_questionId: { userId: user.id, questionId: id } },
  });
  if (!question.active && !attempt) notFound();

  return (
    <div className="stack">
      <Flash saved={query.saved} note="The card is turned in. SCORE is queued for this account." />
      <ChalkCard
        subject={question.subject}
        prompt={question.prompt}
        written={attempt?.typed}
        mark={attempt ? (attempt.matched ? "Exact match" : "Not a match") : undefined}
      />
      {attempt ? (
        <dl className="meta">
          <div>
            <dt>You wrote</dt>
            <dd>{attempt.typed}</dd>
          </div>
          <div>
            <dt>Stored answer</dt>
            <dd>{attempt.expected}</dd>
          </div>
          <div>
            <dt>Result</dt>
            <dd>{attempt.matched ? "Exact match" : "Not a match"}</dd>
          </div>
        </dl>
      ) : (
        <AnswerForm action={submitAnswer} questionId={question.id} />
      )}
      <p>
        <a href="/questions">Back to the board</a>
      </p>
    </div>
  );
}
