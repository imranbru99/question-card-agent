"use client";

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "Palatino, Georgia, serif", background: "#f4f1e8", color: "#14284b", padding: "2rem" }}>
        <main id="main">
          <p>Question Card</p>
          <h1>The desk hit a problem</h1>
          <p>Try again. A saved card and a filed score are not changed by this screen.</p>
          {error.digest ? <p>Reference {error.digest}</p> : null}
          <button type="button" onClick={() => reset()}>
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
