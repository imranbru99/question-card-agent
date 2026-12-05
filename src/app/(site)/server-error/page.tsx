export const metadata = {
  title: "Server error",
  description: "What the Question Card error screen means.",
  robots: { index: false, follow: false },
};

export default function ServerErrorPage() {
  return (
    <article className="prose">
      <p className="kicker">Server error</p>
      <h1>The view failed. The record did not.</h1>
      <p>
        If a page shows the error screen, the desk failed while drawing that view. Cards already turned in, and the
        last SCORE line, stay in the database. Use Try again on that screen. This page explains the screen. It is
        not a separate failure route named 500.
      </p>
      <p>
        <a href="/">Return to the hall</a>
      </p>
    </article>
  );
}
