import { Flash } from "@/components/bits";
import { prisma } from "@/lib/db";
import { deleteTestimonial, saveTestimonial } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Quotes" };

export default async function TestimonialsPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  await requirePermission("content.write");
  const query = await searchParams;
  const quotes = await prisma.testimonial.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <div className="stack">
      <div>
        <p className="kicker">Quotes</p>
        <h1>Hall quotes</h1>
      </div>
      <Flash saved={query.saved} error={query.error} />
      {quotes.map((quote) => (
        <form key={quote.id} action={saveTestimonial} className="panel stack-form">
          <input type="hidden" name="id" value={quote.id} />
          <label className="field">
            <span>Name</span>
            <input name="name" defaultValue={quote.name} required />
          </label>
          <label className="field">
            <span>Role</span>
            <input name="role" defaultValue={quote.role} required />
          </label>
          <label className="field">
            <span>Quote</span>
            <textarea name="quote" defaultValue={quote.quote} required rows={3} />
          </label>
          <label className="field">
            <span>Order</span>
            <input name="sortOrder" type="number" defaultValue={quote.sortOrder} />
          </label>
          <label className="check">
            <input type="checkbox" name="published" defaultChecked={quote.published} />
            <span>Published</span>
          </label>
          <button className="btn" type="submit">
            Save quote
          </button>
        </form>
      ))}
      <form action={saveTestimonial} className="panel stack-form">
        <h2>New quote</h2>
        <label className="field">
          <span>Name</span>
          <input name="name" required />
        </label>
        <label className="field">
          <span>Role</span>
          <input name="role" required />
        </label>
        <label className="field">
          <span>Quote</span>
          <textarea name="quote" required rows={3} />
        </label>
        <label className="field">
          <span>Order</span>
          <input name="sortOrder" type="number" defaultValue={quotes.length + 1} />
        </label>
        <label className="check">
          <input type="checkbox" name="published" defaultChecked />
          <span>Published</span>
        </label>
        <button className="btn" type="submit">
          Add quote
        </button>
      </form>
      {quotes.map((quote) => (
        <form key={`delete-${quote.id}`} action={deleteTestimonial}>
          <input type="hidden" name="id" value={quote.id} />
          <button className="btn btn-danger" type="submit">
            Remove {quote.name}
          </button>
        </form>
      ))}
    </div>
  );
}
