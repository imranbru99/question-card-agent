import { Flash } from "@/components/bits";
import { StateForm } from "@/components/forms";
import { saveDeskSettings } from "@/server/account-actions";
import { requireUser } from "@/server/session";

export const metadata = { title: "Settings" };

export default async function SettingsPage({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const user = await requireUser();
  const query = await searchParams;
  return (
    <div className="stack">
      <div>
        <p className="kicker">Settings</p>
        <h1>Notices and password</h1>
        <p>A SCORE notice stays in the desk. Leave the password fields empty to keep the current password.</p>
      </div>
      <Flash saved={query.saved} />
      <StateForm action={saveDeskSettings} submit="Save settings">
        <label className="check">
          <input type="checkbox" name="notifyOnScore" defaultChecked={user.notifyOnScore} />
          <span>Notice me when SCORE files a line</span>
        </label>
        <label className="field">
          <span>Current password</span>
          <input name="currentPassword" type="password" autoComplete="current-password" />
        </label>
        <label className="field">
          <span>New password</span>
          <input name="nextPassword" type="password" autoComplete="new-password" />
        </label>
      </StateForm>
    </div>
  );
}
