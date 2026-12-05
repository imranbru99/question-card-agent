import { prisma } from "@/lib/db";

export const metadata = { title: "Roles" };

export default async function RolesPage() {
  const roles = await prisma.role.findMany({
    include: { _count: { select: { users: true, permissions: true } } },
    orderBy: { name: "asc" },
  });
  return (
    <div className="stack">
      <div>
        <p className="kicker">Roles</p>
        <h1>ADMIN, STAFF, USER</h1>
        <p>Staff can read this list. Only an admin can save a change, and the server action refuses anyone else.</p>
      </div>
      <ul className="stack-list">
        {roles.map((role) => (
          <li key={role.id}>
            <article className="panel">
              <h2>
                <a href={`/admin/roles/${role.id}`}>{role.name}</a>
              </h2>
              <p>{role.description}</p>
              <p className="muted small">
                {role._count.users} accounts · {role._count.permissions} permissions
              </p>
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}
