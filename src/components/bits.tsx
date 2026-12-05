const ERRORS: Record<string, string> = {
  confirm: "Tick the confirm box before deleting an account.",
  self: "You cannot delete the account you are signed in with.",
  "last-admin": "Keep at least one active admin.",
  email: "Enter a valid support email.",
  description: "Write a role description of at least 8 characters.",
  learner: "That learner is not on the desk.",
  fields: "Fill in the required fields.",
};

export function Flash({
  saved,
  error,
  note,
}: {
  saved?: string;
  error?: string;
  note?: string;
}) {
  if (error) {
    return (
      <p className="alert" role="alert">
        {ERRORS[error] || "The desk could not save that."}
      </p>
    );
  }
  if (saved === "queued") {
    return (
      <p className="notice" role="status">
        A SCORE job for that learner is already waiting.
      </p>
    );
  }
  if (saved) {
    return (
      <p className="notice" role="status">
        {note || "Saved."}
      </p>
    );
  }
  return null;
}

export function ChalkCard({
  subject,
  prompt,
  written,
  mark,
}: {
  subject: string;
  prompt: string;
  written?: string;
  mark?: string;
}) {
  return (
    <article className="chalk-card">
      <p className="subject">{subject}</p>
      <h2 className="chalk-prompt">{prompt}</h2>
      <div className="chalk-rule" aria-hidden="true" />
      {written ? <p className="chalk-answer">{written}</p> : <p className="chalk-blank">Write the whole answer</p>}
      {mark ? <p className="chalk-mark">{mark}</p> : null}
    </article>
  );
}

export function Empty({ children }: { children: React.ReactNode }) {
  return <p className="empty">{children}</p>;
}
