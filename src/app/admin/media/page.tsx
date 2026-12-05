import { Flash } from "@/components/bits";
import { prisma } from "@/lib/db";
import { deleteMedia, saveMedia } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Marks" };

export default async function MediaPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  await requirePermission("content.write");
  const query = await searchParams;
  const marks = await prisma.mediaAsset.findMany({ orderBy: { createdAt: "asc" } });
  return (
    <div className="stack">
      <div>
        <p className="kicker">Marks</p>
        <h1>Mark register</h1>
        <p>Register a path that already lives on this site. There is no file upload.</p>
      </div>
      <Flash saved={query.saved} error={query.error} />
      <ul className="stack-list">
        {marks.map((mark) => (
          <li key={mark.id}>
            <article className="panel">
              <h2>{mark.name}</h2>
              <p>
                <a href={mark.path}>{mark.path}</a> · {mark.mime}
              </p>
              <p>{mark.note}</p>
              <form action={deleteMedia}>
                <input type="hidden" name="id" value={mark.id} />
                <button className="btn btn-danger" type="submit">
                  Remove from the register
                </button>
              </form>
            </article>
          </li>
        ))}
      </ul>
      <form action={saveMedia} className="panel stack-form">
        <h2>Register a path</h2>
        <label className="field">
          <span>Name</span>
          <input name="name" required maxLength={80} />
        </label>
        <label className="field">
          <span>Path</span>
          <input name="path" placeholder="/marks/navy-card.svg" required />
        </label>
        <label className="field">
          <span>Mime</span>
          <input name="mime" defaultValue="image/svg+xml" />
        </label>
        <label className="field">
          <span>Note</span>
          <input name="note" maxLength={200} />
        </label>
        <button className="btn" type="submit">
          Register
        </button>
      </form>
    </div>
  );
}
