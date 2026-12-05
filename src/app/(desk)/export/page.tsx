import { can, requireUser } from "@/server/session";

export const metadata = { title: "CSV" };

export default async function ExportPage() {
  const user = await requireUser();
  const room = can(user, "export.all");
  return (
    <div className="stack">
      <div>
        <p className="kicker">CSV</p>
        <h1>Download the record</h1>
        <p>Your attempts and your filed line are available here. The answer key is limited to staff and admin.</p>
      </div>
      <p className="link-row">
        <a className="btn" href="/api/attempts/export">
          Attempts CSV
        </a>
        <a className="btn" href="/api/scores/export">
          Scores CSV
        </a>
        {room ? (
          <a className="btn btn-ghost" href="/api/questions/export">
            Answer key CSV
          </a>
        ) : null}
      </p>
    </div>
  );
}
