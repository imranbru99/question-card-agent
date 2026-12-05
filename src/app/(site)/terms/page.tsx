export const metadata = {
  title: "Terms",
  description: "Terms for using the Question Card desk, including staff limits and the scoreEnabled flag.",
};

export default function TermsPage() {
  return (
    <article className="prose">
      <p className="kicker">Terms</p>
      <h1>How this desk may be used</h1>
      <p>
        Question Card is a classroom record. You may keep an account as ADMIN, STAFF, or USER. You may not use the
        desk to store another person&apos;s private answers without a reason that belongs to the room.
      </p>
      <p>
        Staff may add questions and may update account details such as a name or a phone number. Staff cannot edit
        roles and cannot delete users. An altered form that asks for those actions is refused by the server.
      </p>
      <p>
        Administrators may turn scoreEnabled off. While it is off, SCORE will not rewrite filed lines. Turning it
        back on does not by itself change history until the job runs.
      </p>
      <p>
        Listed prices are not an offer that completes on this website. There is no checkout. Cards and scores are
        the record of what was typed, not a certificate from an exam board.
      </p>
    </article>
  );
}
