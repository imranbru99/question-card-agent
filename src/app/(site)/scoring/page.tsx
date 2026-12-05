import { SEEDED_LINE } from "@/lib/score";

export const metadata = {
  title: "Scoring",
  description: "SCORE files correct of attempted, then a whole percent. Three of four is 75 percent.",
};

export default function ScoringPage() {
  return (
    <article className="prose">
      <p className="kicker">Scoring</p>
      <h1>The filed line is a fraction you can check</h1>
      <p>
        SCORE counts attempts, not blank cards. Correct is the number of attempts whose typed string matches the
        expected string. Percent is correct divided by attempted, times 100, rounded to a whole number. The sentence
        is always written the same way.
      </p>
      <p className="panel">{SEEDED_LINE}</p>
      <p>That line is the seeded learner. The four attempts are three matches and one miss. 3 divided by 4 is 75.</p>
      <ul>
        <li>1 of 3 rounds to 33 percent.</li>
        <li>2 of 3 rounds to 67 percent.</li>
        <li>0 of 0 files as 0 of 0, 0 percent, and only when a job names that learner.</li>
      </ul>
      <p>
        When scoreEnabled is off, the job still completes. It reports that stored lines were left as filed. Turning
        the flag back on does not change a line until SCORE runs again. The admin jobs page has a Run due jobs
        button. The same queue runs from npm run jobs.
      </p>
    </article>
  );
}
