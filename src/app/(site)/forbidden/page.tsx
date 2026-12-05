export const metadata = {
  title: "Forbidden",
  description: "This account cannot do that on Question Card.",
  robots: { index: false, follow: false },
};

export default function ForbiddenPage() {
  return (
    <article className="prose">
      <p className="kicker">Forbidden</p>
      <h1>That action stays with an admin</h1>
      <p>
        Staff may add questions. Staff cannot edit roles or delete users. A learner cannot open the admin desk.
        The server refused this request. Nothing was deleted and no role was changed.
      </p>
      <p className="link-row">
        <a className="btn" href="/dashboard">
          Back to the desk
        </a>
        <a className="btn btn-ghost" href="/">
          Hall
        </a>
      </p>
    </article>
  );
}
