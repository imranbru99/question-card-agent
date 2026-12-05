export const metadata = {
  title: "Match",
  description: "Question Card matches a trimmed answer to the stored answer, ignoring letter case, as a whole string.",
};

export default function MatchPage() {
  return (
    <article className="prose">
      <p className="kicker">Match</p>
      <h1>Trim, then the whole string</h1>
      <p>
        The rule has three parts and no fourth. Trim spaces at the start and the end. Compare without regard to
        letter case. Require every remaining character to match. There is no partial credit and no extra-word bonus.
      </p>
      <ul>
        <li>Paris matches Paris.</li>
        <li>tokyo matches Tokyo.</li>
        <li>A line with spaces around Ottawa matches Ottawa.</li>
        <li>Paris, France does not match Paris.</li>
        <li>Delhi does not match New Delhi.</li>
        <li>Sydney does not match Canberra.</li>
        <li>Six does not match 6.</li>
      </ul>
      <p>
        The same function runs when a learner turns a card in and again when SCORE files the line. The audit log
        records match true or match false. It does not copy the correct answer.
      </p>
    </article>
  );
}
