import { notFound } from "next/navigation";
import { Flash } from "@/components/bits";
import { PostForm } from "@/components/post-form";
import { prisma } from "@/lib/db";
import { savePost } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Edit post" };

export default async function EditPostPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string }>;
}) {
  await requirePermission("blog.write");
  const { id } = await params;
  const query = await searchParams;
  const post = await prisma.blogPost.findUnique({ where: { id } });
  if (!post) notFound();
  return (
    <div className="stack">
      <div>
        <p className="kicker">Journal</p>
        <h1>Edit post</h1>
        <p className="muted">Public address: /blog/{post.slug}</p>
      </div>
      <Flash saved={query.saved} />
      <PostForm
        action={savePost}
        submit="Save post"
        post={{
          id: post.id,
          title: post.title,
          excerpt: post.excerpt,
          content: post.content,
          authorName: post.authorName,
          published: post.published,
        }}
      />
    </div>
  );
}
