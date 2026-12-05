import { NextResponse } from "next/server";
import { toCsv } from "@/lib/csv";
import { prisma } from "@/lib/db";
import { can, getSessionUser } from "@/server/session";

export async function GET() {
  const user = await getSessionUser();
  if (!user) return new NextResponse("Sign in required.", { status: 401 });
  const all = can(user, "export.all");
  if (!all && !can(user, "attempts.read.own")) return new NextResponse("Forbidden.", { status: 403 });
  const filings = await prisma.scoreFiling.findMany({
    where: all ? {} : { userId: user.id },
    include: { user: true },
    orderBy: { filedAt: "asc" },
  });
  const rows = [
    ["learner_email", "correct", "attempted", "percent", "line", "filed_at"],
    ...filings.map((filing) => [
      filing.user.email,
      filing.correct,
      filing.attempted,
      filing.percent,
      filing.line,
      filing.filedAt.toISOString(),
    ]),
  ];
  return new NextResponse(toCsv(rows), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="question-card-scores.csv"',
    },
  });
}
