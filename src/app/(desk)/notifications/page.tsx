import { Flash } from "@/components/bits";
import { formatWhen } from "@/lib/format";
import { prisma } from "@/lib/db";
import { markNotificationRead } from "@/server/account-actions";
import { requireUser } from "@/server/session";

export const metadata = { title: "Notices" };

export default async function NoticesPage({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const user = await requireUser();
  const query = await searchParams;
  const notes = await prisma.notification.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
  });
  return (
    <div className="stack">
      <div>
        <p className="kicker">Notices</p>
        <h1>Inside the desk</h1>
        <p className="muted">These notices are not email.</p>
      </div>
      <Flash saved={query.saved} note="Marked as read." />
      {notes.length === 0 ? <p className="empty">No notices yet.</p> : null}
      <ul className="stack-list">
        {notes.map((note) => (
          <li key={note.id}>
            <article className="panel">
              <h2>{note.title}</h2>
              <p>{note.body}</p>
              <p className="muted small">
                {formatWhen(note.createdAt)} · {note.read ? "Read" : "New"}
              </p>
              {note.read ? null : (
                <form action={markNotificationRead}>
                  <input type="hidden" name="id" value={note.id} />
                  <button className="btn btn-ghost" type="submit">
                    Mark read
                  </button>
                </form>
              )}
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}
