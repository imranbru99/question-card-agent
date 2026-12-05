import { SEEDED_LINE } from "@/lib/score";

export const metadata = {
  title: "Questions",
  description: "Answers about matching, SCORE, scoreEnabled, roles, and what Question Card refuses to do.",
};

const items = [
  ["What is a match?", "The typed answer and the stored answer, trimmed, compared as a whole string without regard to letter case."],
  ["Does tokyo match Tokyo?", "Yes. Letter case is ignored."],
  ["Does a padded Ottawa match?", "Yes. Spaces at the ends are trimmed. Spaces inside the string stay."],
  ["Does Sydney match the Australia card?", "No. The stored answer is Canberra."],
  ["Does Delhi match New Delhi?", "No. The whole string has to match."],
  ["What does SCORE file?", `A sentence in the form correct of attempted, percent percent. The seeded line is ${SEEDED_LINE}`],
  ["How does rounding work?", "Correct divided by attempted, times 100, rounded to a whole number. 1 of 3 is 33 percent. 2 of 3 is 67 percent."],
  ["What is scoreEnabled?", "A setting. When it is off, SCORE completes and leaves stored lines unchanged."],
  ["Can staff add a question?", "Yes. Staff may add questions. The Kenya card was added that way."],
  ["Can staff delete a user or edit a role?", "No. Those server actions redirect staff to the forbidden page."],
  ["Does the desk generate questions?", "No. There is no live model and no generated question."],
  ["Is there email, checkout, or upload?", "No. Messages stay in the contact inbox. Prices are listed only. Marks are registered by path."],
];

export default function FaqPage() {
  return (
    <div className="stack">
      <div>
        <p className="kicker">Questions</p>
        <h1>Short answers</h1>
      </div>
      {items.map(([question, answer]) => (
        <article className="panel" key={question}>
          <h2>{question}</h2>
          <p>{answer}</p>
        </article>
      ))}
    </div>
  );
}
