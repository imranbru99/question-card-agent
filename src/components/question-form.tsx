"use client";

import { StateForm } from "@/components/forms";
import type { FormState } from "@/lib/types";

export function QuestionForm({
  action,
  submit,
  question,
}: {
  action: (prev: FormState, formData: FormData) => Promise<FormState>;
  submit: string;
  question?: { id: string; subject: string; prompt: string; answer: string; active: boolean };
}) {
  return (
    <StateForm action={action} submit={submit}>
      {question ? <input type="hidden" name="id" value={question.id} /> : null}
      <label className="field">
        <span>Subject</span>
        <input name="subject" defaultValue={question?.subject || ""} maxLength={40} required />
      </label>
      <label className="field">
        <span>Question</span>
        <textarea name="prompt" defaultValue={question?.prompt || ""} maxLength={280} required rows={4} />
      </label>
      <label className="field">
        <span>One correct answer</span>
        <input name="answer" defaultValue={question?.answer || ""} maxLength={80} required />
      </label>
      <label className="check">
        <input type="checkbox" name="active" defaultChecked={question ? question.active : true} />
        <span>On the board for learners</span>
      </label>
    </StateForm>
  );
}
