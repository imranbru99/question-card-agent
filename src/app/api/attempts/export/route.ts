import { NextResponse } from "next/server";
import { toCsv } from "@/lib/csv";
import { prisma } from "@/lib/db";
import { can, getSessionUser } from "@/server/session";

export async function GET() {
  const user = await getSessionUser();
  if (!user) return new NextResponse("Sign in required.", { status: 401 });
  const all = can(user, "export.all");
  if (!all && !can(user, "attempts.read.own")) return new NextResponse("Forbidden.", { status: 403 });
  const attempts = await prisma.attempt.findMany({
    where: all ? {} : { userId: user.id },
    include: { user: true, question: true },
    orderBy: { createdAt: "asc" },
  });
  const rows = [
    ["id", "learner_email", "subject", "prompt", "typed", "expected", "matched", "created_at"],
    ...attempts.map((attempt) => [
      attempt.id,
      attempt.user.email,
      attempt.question.subject,
      attempt.question.prompt,
      attempt.typed,
      attempt.expected,
      attempt.matched,
      attempt.createdAt.toISOString(),
    ]),
  ];
  return new NextResponse(toCsv(rows), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="question-card-attempts.csv"',
    },
  });
}
