import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { formatDay } from "@/lib/format";
import { prisma } from "@/lib/db";

type Params = { slug: string };

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({ where: { slug } });
  if (!post || !post.published) return { title: "Journal" };
  return { title: post.title, description: post.excerpt };
}

export default async function BlogPostPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({ where: { slug } });
  if (!post || !post.published) notFound();
  const paragraphs = post.content.split(/\n\n+/).map((paragraph) => paragraph.trim()).filter(Boolean);
  return (
    <article className="prose">
      <p className="kicker">Journal</p>
      <h1>{post.title}</h1>
      <p className="muted">
        {formatDay(post.publishedAt)} · {post.authorName}
      </p>
      {paragraphs.map((paragraph, index) => (
        <p key={`${post.id}-${index}`}>{paragraph}</p>
      ))}
      <p>
        <a href="/blog">All notes</a>
      </p>
    </article>
  );
}
