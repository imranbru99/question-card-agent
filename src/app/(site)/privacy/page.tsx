export const metadata = {
  title: "Privacy",
  description: "How Question Card stores accounts, answers, and the filed score line.",
};

export default function PrivacyPage() {
  return (
    <article className="prose">
      <p className="kicker">Privacy</p>
      <h1>What the desk keeps</h1>
      <p>
        Accounts store a name, an email, an optional phone and address, and a password hash made with bcrypt. The
        session is an HS256 JWT in an httpOnly cookie. The cookie is not readable by page scripts.
      </p>
      <p>
        A turned-in card stores the typed answer and a copy of the expected answer from that moment. The public
        sample page describes the seeded learner, Priya Nunez, because that account is the published demonstration.
        Other learners are not listed on the public site.
      </p>
      <p>
        CSV downloads require a signed-in session. A learner can download their own attempts and their own filed
        line. The answer key CSV is limited to staff and admin. The audit trail records that a card matched or
        missed. It does not copy the correct answer into the trail.
      </p>
      <p>
        Contact messages stay in the admin inbox. Question Card does not send them onward by email. There is no
        advertising pixel and no third-party model call.
      </p>
    </article>
  );
}
