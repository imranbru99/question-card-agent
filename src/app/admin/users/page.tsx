import { Flash } from "@/components/bits";
import { prisma } from "@/lib/db";

export const metadata = { title: "Accounts" };

export default async function UsersPage({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const query = await searchParams;
  const users = await prisma.user.findMany({ include: { role: true }, orderBy: { email: "asc" } });
  return (
    <div className="stack">
      <div className="split">
        <div>
          <p className="kicker">Accounts</p>
          <h1>People on the desk</h1>
        </div>
        <a className="btn" href="/admin/users/new">
          New account
        </a>
      </div>
      <Flash saved={query.saved} />
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Active</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>
                  <a href={`/admin/users/${user.id}`}>{user.name}</a>
                </td>
                <td>{user.email}</td>
                <td>{user.role.name}</td>
                <td>{user.active ? "Yes" : "No"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
