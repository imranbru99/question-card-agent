import { notFound } from "next/navigation";
import { Flash } from "@/components/bits";
import { formatWhen } from "@/lib/format";
import { prisma } from "@/lib/db";
import { markMessageHandled } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Message" };

export default async function ContactDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string }>;
}) {
  await requirePermission("messages.read");
  const { id } = await params;
  const query = await searchParams;
  const message = await prisma.contactMessage.findUnique({ where: { id } });
  if (!message) notFound();
  return (
    <div className="stack">
      <Flash saved={query.saved} note="Marked handled." />
      <div>
        <p className="kicker">{message.handled ? "Handled" : "Open"}</p>
        <h1>{message.subject}</h1>
        <p className="muted">
          {message.name} · {message.email} · {formatWhen(message.createdAt)}
        </p>
      </div>
      <article className="panel">
        <p>{message.message}</p>
      </article>
      {message.handled ? null : (
        <form action={markMessageHandled}>
          <input type="hidden" name="id" value={message.id} />
          <button className="btn" type="submit">
            Mark handled
          </button>
        </form>
      )}
    </div>
  );
}
