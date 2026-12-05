import { Flash } from "@/components/bits";
import { formatWhen } from "@/lib/format";
import { prisma } from "@/lib/db";
import { scoreEnabled } from "@/lib/settings";
import { enqueueScoreJob, processJobs } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Jobs" };

export default async function JobsPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; error?: string; processed?: string; completed?: string; failed?: string }>;
}) {
  await requirePermission("jobs.read");
  const query = await searchParams;
  const [jobs, learners, enabled] = await Promise.all([
    prisma.job.findMany({ orderBy: { createdAt: "desc" }, take: 40, include: { createdBy: true } }),
    prisma.user.findMany({ orderBy: { email: "asc" }, select: { id: true, email: true, name: true } }),
    scoreEnabled(),
  ]);
  const ran = query.processed != null;
  return (
    <div className="stack">
      <div>
        <p className="kicker">Jobs</p>
        <h1>SCORE queue</h1>
        <p>
          scoreEnabled is {enabled ? "on" : "off"}. When it is off, a completed job leaves stored lines as filed.
          The same queue runs from npm run jobs.
        </p>
      </div>
      <Flash saved={ran ? undefined : query.saved} error={query.error} />
      {ran ? (
        <p className="notice" role="status">
          Processed {query.processed}. Completed {query.completed}. Failed {query.failed}.
        </p>
      ) : null}
      <form action={processJobs}>
        <button className="btn" type="submit">
          Run due jobs
        </button>
      </form>
      <form action={enqueueScoreJob} className="panel stack-form">
        <h2>Enqueue SCORE</h2>
        <label className="field">
          <span>Learner, or leave blank for everyone with attempts</span>
          <select name="userId" defaultValue="">
            <option value="">Every learner with attempts</option>
            {learners.map((learner) => (
              <option key={learner.id} value={learner.id}>
                {learner.name} ({learner.email})
              </option>
            ))}
          </select>
        </label>
        <button className="btn btn-ghost" type="submit">
          Queue SCORE
        </button>
      </form>
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>Type</th>
              <th>Status</th>
              <th>Result</th>
              <th>When</th>
              <th>By</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map((job) => (
              <tr key={job.id}>
                <td>
                  <a href={`/admin/jobs/${job.id}`}>{job.type}</a>
                </td>
                <td>{job.status}</td>
                <td>{job.result || job.lastError}</td>
                <td>{formatWhen(job.createdAt)}</td>
                <td>{job.createdBy?.email || "System"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
