"use client";

import { StateForm } from "@/components/forms";
import type { FormState } from "@/lib/types";

export function AnswerForm({
  action,
  questionId,
}: {
  action: (prev: FormState, formData: FormData) => Promise<FormState>;
  questionId: string;
}) {
  return (
    <StateForm action={action} submit="Turn in this card">
      <input type="hidden" name="questionId" value={questionId} />
      <label className="field">
        <span>Your answer</span>
        <input name="typed" maxLength={80} autoComplete="off" required />
      </label>
      <p className="muted small">The desk trims the ends and ignores letter case. The whole remaining string must match.</p>
    </StateForm>
  );
}
