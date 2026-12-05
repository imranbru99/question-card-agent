import { notFound } from "next/navigation";
import { Flash } from "@/components/bits";
import { prisma } from "@/lib/db";
import { saveRole } from "@/server/admin-actions";
import { requireStaffDesk } from "@/server/session";

export const metadata = { title: "Role" };

export default async function RoleDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  const actor = await requireStaffDesk();
  const { id } = await params;
  const query = await searchParams;
  const role = await prisma.role.findUnique({
    where: { id },
    include: { permissions: true },
  });
  if (!role) notFound();
  const permissions = await prisma.permission.findMany({ orderBy: { key: "asc" } });
  const selected = new Set(role.permissions.map((row) => row.permissionId));
  return (
    <div className="stack">
      <div>
        <p className="kicker">Role</p>
        <h1>{role.name}</h1>
        <p>{role.description}</p>
      </div>
      <Flash saved={query.saved} error={query.error} />
      {actor.role === "ADMIN" ? (
        <form action={saveRole} className="stack-form">
          <input type="hidden" name="id" value={role.id} />
          <label className="field">
            <span>Description</span>
            <textarea name="description" defaultValue={role.description} required rows={3} />
          </label>
          <fieldset className="stack">
            <legend>Permissions</legend>
            {permissions.map((permission) => (
              <label className="check" key={permission.id}>
                <input type="checkbox" name="permissionId" value={permission.id} defaultChecked={selected.has(permission.id)} />
                <span>
                  {permission.name}
                  <span className="muted"> — {permission.description}</span>
                </span>
              </label>
            ))}
          </fieldset>
          <button className="btn" type="submit">
            Save role
          </button>
        </form>
      ) : (
        <ul>
          {permissions
            .filter((permission) => selected.has(permission.id))
            .map((permission) => (
              <li key={permission.id}>
                {permission.name}. {permission.description}
              </li>
            ))}
          <p className="muted">Staff cannot edit roles.</p>
        </ul>
      )}
    </div>
  );
}
