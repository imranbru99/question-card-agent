import { notFound } from "next/navigation";
import { Flash } from "@/components/bits";
import { UserForm } from "@/components/user-form";
import { prisma } from "@/lib/db";
import { deleteUser, saveUser } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Account" };

export default async function UserDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  const actor = await requirePermission("users.write");
  const { id } = await params;
  const query = await searchParams;
  const [user, roles] = await Promise.all([
    prisma.user.findUnique({ where: { id }, include: { role: true } }),
    prisma.role.findMany({ orderBy: { name: "asc" } }),
  ]);
  if (!user) notFound();
  return (
    <div className="stack">
      <div>
        <p className="kicker">{user.role.name}</p>
        <h1>{user.name}</h1>
      </div>
      <Flash saved={query.saved} error={query.error} />
      <UserForm
        action={saveUser}
        submit="Save account"
        roles={roles}
        canEditRole={actor.role === "ADMIN"}
        user={{
          id: user.id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          address: user.address,
          roleId: user.roleId,
          active: user.active,
          notifyOnScore: user.notifyOnScore,
        }}
      />
      {actor.role === "ADMIN" ? (
        <form action={deleteUser} className="panel">
          <h2>Delete this account</h2>
          <p>Staff cannot run this action. Attempts and the filed line for this person are removed with the account. Questions they wrote stay on the board.</p>
          <input type="hidden" name="id" value={user.id} />
          <label className="check">
            <input type="checkbox" name="confirm" />
            <span>I confirm this delete</span>
          </label>
          <button className="btn btn-danger" type="submit">
            Delete account
          </button>
        </form>
      ) : (
        <p className="muted">Staff cannot delete users.</p>
      )}
    </div>
  );
}
