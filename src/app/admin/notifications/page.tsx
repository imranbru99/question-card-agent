import { formatWhen } from "@/lib/format";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export const metadata = { title: "All notices" };

export default async function AdminNoticesPage() {
  await requirePermission("notifications.read");
  const notes = await prisma.notification.findMany({
    include: { user: true },
    orderBy: { createdAt: "desc" },
    take: 80,
  });
  return (
    <div className="stack">
      <div>
        <p className="kicker">Notices</p>
        <h1>Across accounts</h1>
      </div>
      <ul className="stack-list">
        {notes.map((note) => (
          <li key={note.id}>
            <article className="panel">
              <h2>{note.title}</h2>
              <p>{note.body}</p>
              <p className="muted small">
                {note.user.email} · {formatWhen(note.createdAt)} · {note.read ? "Read" : "New"}
              </p>
            </article>
          </li>
        ))}
      </ul>
      {notes.length === 0 ? <p className="empty">No notices yet.</p> : null}
    </div>
  );
}
