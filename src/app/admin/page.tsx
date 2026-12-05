import { prisma } from "@/lib/db";
import { scoreEnabled } from "@/lib/settings";
import { requireStaffDesk } from "@/server/session";

export const metadata = { title: "Admin" };

export default async function AdminHome() {
  const user = await requireStaffDesk();
  const [people, questions, attempts, filings, pending, enabled] = await Promise.all([
    prisma.user.count(),
    prisma.question.count(),
    prisma.attempt.count(),
    prisma.scoreFiling.count(),
    prisma.job.count({ where: { status: "pending" } }),
    scoreEnabled(),
  ]);
  return (
    <div className="stack">
      <div>
        <p className="kicker">{user.role === "ADMIN" ? "Admin" : "Staff"}</p>
        <h1>North Hall office</h1>
        <p>scoreEnabled is {enabled ? "on" : "off"}. Pending SCORE jobs: {pending}.</p>
      </div>
      <section className="stats">
        <article className="stat">
          <strong>{people}</strong>Accounts
        </article>
        <article className="stat">
          <strong>{questions}</strong>Questions
        </article>
        <article className="stat">
          <strong>{attempts}</strong>Attempts
        </article>
        <article className="stat">
          <strong>{filings}</strong>Filed lines
        </article>
      </section>
      <nav className="link-row" aria-label="Office">
        <a href="/admin/questions/new">Add a question</a>
        <a href="/admin/jobs">Run SCORE</a>
        <a href="/admin/roles">Roles</a>
        <a href="/admin/permissions">Permissions</a>
        <a href="/admin/contacts">Messages</a>
        <a href="/admin/audit">Audit</a>
        <a href="/admin/notifications">Notices</a>
        <a href="/admin/testimonials">Quotes</a>
        <a href="/admin/pricing">Prices</a>
        <a href="/admin/media">Marks</a>
        <a href="/admin/export">CSV</a>
      </nav>
    </div>
  );
}
