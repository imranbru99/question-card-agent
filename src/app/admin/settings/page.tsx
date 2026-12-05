import { Flash } from "@/components/bits";
import { getSettings } from "@/lib/settings";
import { saveSettings } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Desk settings" };

export default async function AdminSettingsPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  await requirePermission("settings.write");
  const query = await searchParams;
  const brand = await getSettings();
  return (
    <div className="stack">
      <div>
        <p className="kicker">Settings</p>
        <h1>School card and scoreEnabled</h1>
        <p>
          scoreEnabled is the switch for SCORE. On, the job writes a new line. Off, the job completes and leaves
          stored lines as filed.
        </p>
      </div>
      <Flash saved={query.saved} error={query.error} />
      <form action={saveSettings} className="stack-form">
        <label className="field">
          <span>School name</span>
          <input name="companyName" defaultValue={brand.companyName} maxLength={80} />
        </label>
        <label className="field">
          <span>Support email</span>
          <input name="supportEmail" type="email" defaultValue={brand.supportEmail} />
        </label>
        <label className="field">
          <span>Desk name</span>
          <input name="deskName" defaultValue={brand.deskName} maxLength={80} />
        </label>
        <label className="check">
          <input type="checkbox" name="scoreEnabled" defaultChecked={brand.scoreEnabled} />
          <span>scoreEnabled</span>
        </label>
        <button className="btn" type="submit">
          Save settings
        </button>
      </form>
    </div>
  );
}
