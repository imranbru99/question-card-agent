export default function NotFound() {
  return (
    <main id="main" className="wrap page">
      <p className="kicker">Question Card</p>
      <h1>That card is not on the board</h1>
      <p>The address does not match a page on this desk. The question bank and filed scores are unchanged.</p>
      <p className="link-row">
        <a className="btn" href="/">
          Back to the hall
        </a>
        <a className="btn btn-ghost" href="/contact">
          Contact
        </a>
      </p>
    </main>
  );
}
