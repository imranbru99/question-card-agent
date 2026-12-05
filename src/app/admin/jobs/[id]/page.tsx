import { notFound } from "next/navigation";
import { Flash } from "@/components/bits";
import { formatWhen } from "@/lib/format";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Job" };

export default async function JobDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string }>;
}) {
  await requirePermission("jobs.read");
  const { id } = await params;
  const query = await searchParams;
  const job = await prisma.job.findUnique({ where: { id }, include: { createdBy: true } });
  if (!job) notFound();
  return (
    <div className="stack">
      <Flash saved={query.saved} note="SCORE is queued." />
      <div>
        <p className="kicker">{job.status}</p>
        <h1>{job.type}</h1>
      </div>
      <dl className="meta">
        <div>
          <dt>Payload</dt>
          <dd>{job.payload}</dd>
        </div>
        <div>
          <dt>Result</dt>
          <dd>{job.result || "—"}</dd>
        </div>
        <div>
          <dt>Error</dt>
          <dd>{job.lastError || "—"}</dd>
        </div>
        <div>
          <dt>Attempts</dt>
          <dd>{job.attempts}</dd>
        </div>
        <div>
          <dt>Created</dt>
          <dd>{formatWhen(job.createdAt)}</dd>
        </div>
        <div>
          <dt>By</dt>
          <dd>{job.createdBy?.email || "System"}</dd>
        </div>
      </dl>
    </div>
  );
}
