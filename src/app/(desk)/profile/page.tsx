import { Flash } from "@/components/bits";
import { StateForm } from "@/components/forms";
import { saveProfile } from "@/server/account-actions";
import { requireUser } from "@/server/session";

export const metadata = { title: "Profile" };

export default async function ProfilePage({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const user = await requireUser();
  const query = await searchParams;
  return (
    <div className="stack">
      <div>
        <p className="kicker">Profile</p>
        <h1>{user.name}</h1>
        <p className="muted">
          {user.email} · {user.role}
        </p>
      </div>
      <Flash saved={query.saved} />
      <StateForm action={saveProfile} submit="Save profile">
        <label className="field">
          <span>Name</span>
          <input name="name" defaultValue={user.name} required maxLength={80} />
        </label>
        <label className="field">
          <span>Phone</span>
          <input name="phone" defaultValue={user.phone} maxLength={40} />
        </label>
        <label className="field">
          <span>Address</span>
          <input name="address" defaultValue={user.address} maxLength={160} />
        </label>
      </StateForm>
    </div>
  );
}
