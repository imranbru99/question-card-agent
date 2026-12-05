import { StateForm } from "@/components/forms";
import { register } from "@/server/auth-actions";

export const metadata = {
  title: "Join",
  description: "Open a learner account on Question Card.",
  robots: { index: false, follow: false },
};

export default function RegisterPage() {
  return (
    <div className="stack">
      <article className="prose">
        <p className="kicker">Join</p>
        <h1>Open a learner desk</h1>
        <p>A new account is a USER. You can turn cards in. You cannot add the correct answer or change a role.</p>
      </article>
      <StateForm action={register} submit="Create the account">
        <label className="field">
          <span>Name</span>
          <input name="name" required maxLength={80} />
        </label>
        <label className="field">
          <span>Email</span>
          <input name="email" type="email" autoComplete="username" required />
        </label>
        <label className="field">
          <span>Password</span>
          <input name="password" type="password" autoComplete="new-password" minLength={8} required />
        </label>
      </StateForm>
    </div>
  );
}
