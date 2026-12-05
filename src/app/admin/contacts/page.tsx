import { Flash } from "@/components/bits";
import { formatWhen } from "@/lib/format";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Messages" };

export default async function ContactsPage({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  await requirePermission("messages.read");
  const query = await searchParams;
  const messages = await prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <div className="stack">
      <div>
        <p className="kicker">Messages</p>
        <h1>Contact inbox</h1>
        <p>Messages stay here. The desk does not email them onward.</p>
      </div>
      <Flash saved={query.saved} />
      <ul className="stack-list">
        {messages.map((message) => (
          <li key={message.id}>
            <article className="panel">
              <h2>
                <a href={`/admin/contacts/${message.id}`}>{message.subject}</a>
              </h2>
              <p className="muted small">
                {message.name} · {message.email} · {formatWhen(message.createdAt)} · {message.handled ? "Handled" : "Open"}
              </p>
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}
