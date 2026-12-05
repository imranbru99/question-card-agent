import { Flash } from "@/components/bits";
import { StateForm } from "@/components/forms";
import { safeNext } from "@/lib/validators";
import { login } from "@/server/auth-actions";

export const metadata = {
  title: "Sign in",
  description: "Sign in to the Question Card desk.",
  robots: { index: false, follow: false },
};

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const query = await searchParams;
  const next = safeNext(query.next ?? null);
  return (
    <div className="stack">
      <div>
        <p className="kicker">Sign in</p>
        <h1>North Hall desk</h1>
      </div>
      <StateForm action={login} submit="Sign in">
        <input type="hidden" name="next" value={next} />
        <label className="field">
          <span>Email</span>
          <input name="email" type="email" autoComplete="username" required />
        </label>
        <label className="field">
          <span>Password</span>
          <input name="password" type="password" autoComplete="current-password" required />
        </label>
      </StateForm>
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>Role</th>
              <th>Email</th>
              <th>Password</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Admin</td>
              <td>admin@questioncard.test</td>
              <td>Admin12345!</td>
            </tr>
            <tr>
              <td>Staff</td>
              <td>staff@questioncard.test</td>
              <td>Staff12345!</td>
            </tr>
            <tr>
              <td>Learner</td>
              <td>user@questioncard.test</td>
              <td>User12345!</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        New to the hall? <a href="/register">Open a learner account</a>.
      </p>
      <Flash />
    </div>
  );
}
