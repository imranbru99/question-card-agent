import { SEEDED_LINE } from "@/lib/score";

export const metadata = { title: "Guide" };

export default function GuidePage() {
  return (
    <article className="prose">
      <p className="kicker">Guide</p>
      <h1>How to use the desk</h1>
      <p>Open a card on the board. Write the whole answer. Turn it in once. The card then shows Exact match or Not a match and the stored answer.</p>
      <p>
        Spaces at the ends do not count. Letter case does not count. Extra words do count, so New Delhi is not the
        same card as Delhi.
      </p>
      <p>
        SCORE writes the sentence. The seeded learner is filed as {SEEDED_LINE} If scoreEnabled is off, the job
        finishes and leaves that sentence alone.
      </p>
      <p>
        Staff who need to add a card use Admin, then Questions. Changing a role or deleting an account from a staff
        session is refused.
      </p>
    </article>
  );
}
