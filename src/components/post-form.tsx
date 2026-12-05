"use client";

import { StateForm } from "@/components/forms";
import type { FormState } from "@/lib/types";

export function PostForm({
  action,
  submit,
  post,
}: {
  action: (prev: FormState, formData: FormData) => Promise<FormState>;
  submit: string;
  post?: { id: string; title: string; excerpt: string; content: string; authorName: string; published: boolean };
}) {
  return (
    <StateForm action={action} submit={submit}>
      {post ? <input type="hidden" name="id" value={post.id} /> : null}
      <label className="field">
        <span>Title</span>
        <input name="title" defaultValue={post?.title || ""} required maxLength={140} />
      </label>
      <label className="field">
        <span>Excerpt</span>
        <textarea name="excerpt" defaultValue={post?.excerpt || ""} required maxLength={280} rows={3} />
      </label>
      <label className="field">
        <span>Author</span>
        <input name="authorName" defaultValue={post?.authorName || ""} required maxLength={80} />
      </label>
      <label className="field">
        <span>Post</span>
        <textarea name="content" defaultValue={post?.content || ""} required rows={14} />
      </label>
      <label className="check">
        <input type="checkbox" name="published" defaultChecked={post ? post.published : true} />
        <span>Published</span>
      </label>
    </StateForm>
  );
}
