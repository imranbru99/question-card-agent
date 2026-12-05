import { requirePermission } from "@/server/session";

export const metadata = { title: "Export" };

export default async function AdminExportPage() {
  await requirePermission("export.all");
  return (
    <div className="stack">
      <div>
        <p className="kicker">CSV</p>
        <h1>Room downloads</h1>
        <p>The question file includes the correct answer. Keep it with the staff room.</p>
      </div>
      <p className="link-row">
        <a className="btn" href="/api/attempts/export">
          Attempts
        </a>
        <a className="btn" href="/api/scores/export">
          Scores
        </a>
        <a className="btn" href="/api/questions/export">
          Answer key
        </a>
      </p>
    </div>
  );
}
