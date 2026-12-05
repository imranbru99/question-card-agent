import { PostForm } from "@/components/post-form";
import { savePost } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "New post" };

export default async function NewPostPage() {
  await requirePermission("blog.write");
  return (
    <div className="stack">
      <div>
        <p className="kicker">Journal</p>
        <h1>New post</h1>
      </div>
      <PostForm action={savePost} submit="Publish post" />
    </div>
  );
}
