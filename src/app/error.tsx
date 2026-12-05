"use client";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main id="main" className="wrap page">
      <p className="kicker">Question Card</p>
      <h1>This page did not finish</h1>
      <p>The desk hit a problem while drawing this view. Saved cards and filed scores stay as they were. You can try the view again.</p>
      {error.digest ? <p className="muted">Reference {error.digest}</p> : null}
      <p className="link-row">
        <button className="btn" type="button" onClick={() => reset()}>
          Try again
        </button>
        <a className="btn btn-ghost" href="/server-error">
          About this screen
        </a>
      </p>
    </main>
  );
}
