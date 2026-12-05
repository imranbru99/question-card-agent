import { QuestionForm } from "@/components/question-form";
import { saveQuestion } from "@/server/question-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "New question" };

export default async function NewQuestionPage() {
  await requirePermission("questions.write");
  return (
    <div className="stack">
      <div>
        <p className="kicker">Questions</p>
        <h1>Add a card</h1>
        <p>Write the question and one correct answer. The desk will not invent either.</p>
      </div>
      <QuestionForm action={saveQuestion} submit="Save card" />
    </div>
  );
}
