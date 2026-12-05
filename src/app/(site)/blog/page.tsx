import { formatDay } from "@/lib/format";
import { prisma } from "@/lib/db";

export const metadata = {
  title: "Journal",
  description: "Notes from North Hall on whole-string matching, the 75 percent line, and scoreEnabled.",
};

export default async function BlogPage() {
  const posts = await prisma.blogPost.findMany({
    where: { published: true },
    orderBy: { publishedAt: "desc" },
  });
  return (
    <div className="stack">
      <div>
        <p className="kicker">Journal</p>
        <h1>Notes from the hall</h1>
        <p>These posts are stored in the desk. They describe the match rule and the filed line. They are not generated.</p>
      </div>
      <ul className="stack-list">
        {posts.map((post) => (
          <li key={post.id}>
            <article className="panel">
              <p className="muted small">{formatDay(post.publishedAt)} · {post.authorName}</p>
              <h2>
                <a href={`/blog/${post.slug}`}>{post.title}</a>
              </h2>
              <p>{post.excerpt}</p>
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}
