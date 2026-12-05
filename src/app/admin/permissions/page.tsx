import { prisma } from "@/lib/db";

export const metadata = { title: "Permissions" };

export default async function PermissionsPage() {
  const permissions = await prisma.permission.findMany({ orderBy: { key: "asc" } });
  return (
    <div className="stack">
      <div>
        <p className="kicker">Permissions</p>
        <h1>What each key allows</h1>
        <p>users.delete and roles.write are withheld from staff. Admin actions still check the role name before those writes.</p>
      </div>
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>Key</th>
              <th>Name</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            {permissions.map((permission) => (
              <tr key={permission.id}>
                <td>{permission.key}</td>
                <td>{permission.name}</td>
                <td>{permission.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
