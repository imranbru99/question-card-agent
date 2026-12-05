import { ChalkCard } from "@/components/bits";

export const metadata = {
  title: "The card",
  description: "A Question Card holds a subject, one question, and one correct answer on school navy.",
};

export default function TheCardPage() {
  return (
    <div className="stack">
      <article className="prose">
        <p className="kicker">The card</p>
        <h1>Navy ground, chalk question, one answer</h1>
        <p>
          Each card has a subject, a question, and one correct answer. The answer is stored as the writer typed it.
          Learners do not see that string until they turn the card in. After that, the desk shows what they wrote,
          what was stored, and whether the whole string matched.
        </p>
        <p>
          A card can leave the board without being deleted. Retiring it sets it inactive. Attempts already turned in
          keep the expected answer that was on the card at that moment, so a later edit does not quietly rewrite
          history inside the attempt. The next SCORE still compares typed text with that stored expected string.
        </p>
      </article>
      <div className="grid-2">
        <ChalkCard subject="Geography" prompt="What is the capital city of Japan?" written="tokyo" mark="Exact match" />
        <ChalkCard subject="Geography" prompt="What is the capital city of Australia?" written="Sydney" mark="Not a match" />
      </div>
    </div>
  );
}
