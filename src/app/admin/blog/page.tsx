import { Flash } from "@/components/bits";
import { formatDay } from "@/lib/format";
import { prisma } from "@/lib/db";

export const metadata = { title: "Journal admin" };

export default async function AdminBlogPage({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const query = await searchParams;
  const posts = await prisma.blogPost.findMany({ orderBy: { updatedAt: "desc" } });
  return (
    <div className="stack">
      <div className="split">
        <div>
          <p className="kicker">Journal</p>
          <h1>Posts</h1>
        </div>
        <a className="btn" href="/admin/blog/new">
          New post
        </a>
      </div>
      <Flash saved={query.saved} />
      <ul className="stack-list">
        {posts.map((post) => (
          <li key={post.id}>
            <article className="panel">
              <h2>
                <a href={`/admin/blog/${post.id}`}>{post.title}</a>
              </h2>
              <p className="muted small">
                {post.published ? "Published" : "Draft"} · {formatDay(post.publishedAt)} · {post.authorName}
              </p>
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}
