"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { writeAudit } from "@/lib/audit";
import { prisma } from "@/lib/db";
import { enqueueScore } from "@/lib/jobs";
import { answersMatch } from "@/lib/score";
import type { FormState } from "@/lib/types";
import { cleanText } from "@/lib/validators";
import { can, requirePermission, requireUser } from "@/server/session";

export async function saveQuestion(_prev: FormState, formData: FormData): Promise<FormState> {
  const actor = await requirePermission("questions.write");
  const id = String(formData.get("id") || "");
  const subject = cleanText(formData.get("subject"), 40);
  const prompt = cleanText(formData.get("prompt"), 280);
  const answer = cleanText(formData.get("answer"), 80);
  const active = formData.get("active") === "on";

  if (subject.length < 2) return { error: "Enter a subject of at least 2 characters." };
  if (prompt.length < 8) return { error: "Write a question of at least 8 characters." };
  if (answer.length < 1) return { error: "Write one correct answer." };

  if (id) {
    const existing = await prisma.question.findUnique({ where: { id } });
    if (!existing) return { error: "That card is not on the board." };
    await prisma.question.update({
      where: { id },
      data: { subject, prompt, answer, active },
    });
    await writeAudit(actor.id, "question.update", "Question", id, `Updated a ${subject} card.`);
    revalidatePath("/admin/questions");
    revalidatePath("/questions");
    redirect(`/admin/questions/${id}?saved=1`);
  }

  const created = await prisma.question.create({
    data: { subject, prompt, answer, active, authorId: actor.id },
  });
  await writeAudit(actor.id, "question.create", "Question", created.id, `Added a ${subject} card.`);
  revalidatePath("/admin/questions");
  revalidatePath("/questions");
  redirect(`/admin/questions/${created.id}?saved=1`);
}

export async function retireQuestion(formData: FormData) {
  const actor = await requirePermission("questions.write");
  const id = String(formData.get("id") || "");
  const question = await prisma.question.findUnique({ where: { id } });
  if (!question) redirect("/admin/questions");
  await prisma.question.update({ where: { id }, data: { active: false } });
  await writeAudit(actor.id, "question.retire", "Question", id, "Retired a card from the board.");
  revalidatePath("/admin/questions");
  revalidatePath("/questions");
  redirect(`/admin/questions/${id}?saved=1`);
}

export async function submitAnswer(_prev: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser();
  if (!can(user, "attempts.write.own")) redirect("/forbidden");
  const questionId = String(formData.get("questionId") || "");
  const typed = String(formData.get("typed") ?? "");
  if (typed.trim().length < 1) return { error: "Write an answer on the line." };
  if (typed.length > 80) return { error: "Keep the answer to 80 characters." };

  const question = await prisma.question.findUnique({ where: { id: questionId } });
  if (!question || !question.active) return { error: "That card is not on the board." };

  const existing = await prisma.attempt.findUnique({
    where: { userId_questionId: { userId: user.id, questionId } },
  });
  if (existing) return { error: "This card is already turned in." };

  const matched = answersMatch(typed, question.answer);
  const attempt = await prisma.attempt.create({
    data: {
      userId: user.id,
      questionId,
      typed,
      expected: question.answer,
      matched,
    },
  });
  await enqueueScore(user.id, user.id);
  await writeAudit(user.id, "attempt.create", "Attempt", attempt.id, matched ? "Match true." : "Match false.");
  revalidatePath("/questions");
  revalidatePath("/attempts");
  revalidatePath("/dashboard");
  revalidatePath("/filed");
  redirect(`/questions/${questionId}?saved=1`);
}
