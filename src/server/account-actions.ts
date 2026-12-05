"use server";

import bcrypt from "bcryptjs";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { writeAudit } from "@/lib/audit";
import { prisma } from "@/lib/db";
import type { FormState } from "@/lib/types";
import { cleanText } from "@/lib/validators";
import { requireUser } from "@/server/session";

export async function saveProfile(_prev: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser();
  const name = cleanText(formData.get("name"), 80);
  const phone = cleanText(formData.get("phone"), 40);
  const address = cleanText(formData.get("address"), 160);
  if (name.length < 2) return { error: "Enter the name you want on the account." };
  await prisma.user.update({ where: { id: user.id }, data: { name, phone, address } });
  await writeAudit(user.id, "profile.update", "User", user.id, "Updated profile details.");
  revalidatePath("/profile");
  redirect("/profile?saved=1");
}

export async function saveDeskSettings(_prev: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser();
  const notifyOnScore = formData.get("notifyOnScore") === "on";
  const current = String(formData.get("currentPassword") || "");
  const next = String(formData.get("nextPassword") || "");
  const data: { notifyOnScore: boolean; passwordHash?: string } = { notifyOnScore };

  if (next || current) {
    if (next.length < 8 || next.length > 72) return { error: "Use a new password of 8 to 72 characters." };
    const row = await prisma.user.findUnique({ where: { id: user.id } });
    if (!row) return { error: "That account is not available." };
    const match = await bcrypt.compare(current, row.passwordHash);
    if (!match) return { error: "The current password does not match." };
    data.passwordHash = await bcrypt.hash(next, 10);
  }

  await prisma.user.update({ where: { id: user.id }, data });
  await writeAudit(user.id, "settings.update", "User", user.id, `notifyOnScore=${notifyOnScore}.`);
  revalidatePath("/settings");
  redirect("/settings?saved=1");
}

export async function markNotificationRead(formData: FormData) {
  const user = await requireUser();
  const id = String(formData.get("id") || "");
  const note = await prisma.notification.findUnique({ where: { id } });
  if (!note || note.userId !== user.id) redirect("/notifications");
  await prisma.notification.update({ where: { id }, data: { read: true } });
  revalidatePath("/notifications");
  redirect("/notifications?saved=1");
}
