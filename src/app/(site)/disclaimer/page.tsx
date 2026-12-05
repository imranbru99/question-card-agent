export const metadata = {
  title: "Disclaimer",
  description: "Question Card checks a string. It is not an exam board, a tutor, or a generated quiz.",
};

export default function DisclaimerPage() {
  return (
    <article className="prose">
      <p className="kicker">Disclaimer</p>
      <h1>A string check, not a certificate</h1>
      <p>
        Question Card tells you whether a typed answer matches one stored answer. It does not grade an essay, speak
        a score, or decide that a learner is ready for the next year. The percent is arithmetic. Three of four is
        75 percent because 3 divided by 4 is 0.75.
      </p>
      <p>
        Capital cities on the seeded board are ordinary reference facts: Paris, Tokyo, Ottawa, Canberra, Nairobi,
        and New Delhi. If a city&apos;s status changes in the world, a person has to edit the card. The desk will
        not notice on its own.
      </p>
      <p>
        Nothing here is medical, legal, or financial advice. Nothing here is an official examination result.
      </p>
    </article>
  );
}
