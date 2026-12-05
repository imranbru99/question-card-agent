import { NextResponse } from "next/server";
import { toCsv } from "@/lib/csv";
import { prisma } from "@/lib/db";
import { can, getSessionUser } from "@/server/session";

export async function GET() {
  const user = await getSessionUser();
  if (!user) return new NextResponse("Sign in required.", { status: 401 });
  if (!can(user, "export.all")) return new NextResponse("Forbidden.", { status: 403 });
  const questions = await prisma.question.findMany({
    include: { author: true },
    orderBy: { createdAt: "asc" },
  });
  const rows = [
    ["id", "subject", "prompt", "answer", "active", "author_email", "created_at"],
    ...questions.map((question) => [
      question.id,
      question.subject,
      question.prompt,
      question.answer,
      question.active,
      question.author?.email || "",
      question.createdAt.toISOString(),
    ]),
  ];
  return new NextResponse(toCsv(rows), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="question-card-answers.csv"',
    },
  });
}
