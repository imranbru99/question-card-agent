import { Flash } from "@/components/bits";
import { StateForm } from "@/components/forms";
import { sendMessage } from "@/server/contact-actions";

export const metadata = {
  title: "Contact",
  description: "Write to the North Hall desk. The message is stored. Question Card does not send email.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
}) {
  const query = await searchParams;
  return (
    <div className="stack">
      <article className="prose">
        <p className="kicker">Contact</p>
        <h1>Write to North Hall</h1>
        <p>
          The form stores a message for the desk. It does not send email. Support listed on the settings card is
          hello@questioncard.test.
        </p>
      </article>
      <Flash saved={query.saved} note="The message is in the desk inbox." />
      <StateForm action={sendMessage} submit="Send the message">
        <label className="field">
          <span>Name</span>
          <input name="name" required maxLength={80} />
        </label>
        <label className="field">
          <span>Email</span>
          <input name="email" type="email" required maxLength={160} />
        </label>
        <label className="field">
          <span>Subject</span>
          <input name="subject" required maxLength={140} />
        </label>
        <label className="field">
          <span>Message</span>
          <textarea name="message" required maxLength={2000} rows={6} />
        </label>
      </StateForm>
    </div>
  );
}
