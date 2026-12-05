import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";
import { JOURNAL } from "../src/lib/journal";
import { enqueueScore, processDueJobs } from "../src/lib/jobs";
import { PERMISSIONS, STAFF_EXCLUDED, USER_PERMISSIONS, type PermissionKey } from "../src/lib/permissions";
import { answersMatch, scoreCounts, SEEDED_LINE, tallyAttempts } from "../src/lib/score";

const prisma = new PrismaClient();

function assertRules() {
  if (!answersMatch("Paris", "Paris")) throw new Error("Paris must match Paris.");
  if (!answersMatch("tokyo", "Tokyo")) throw new Error("Letter case must not decide the match.");
  if (!answersMatch("  Ottawa  ", "Ottawa")) throw new Error("Trimmed Ottawa must match.");
  if (answersMatch("Sydney", "Canberra")) throw new Error("Sydney must miss Canberra.");
  if (answersMatch("Paris, France", "Paris")) throw new Error("The whole string must match.");
  if (answersMatch("Delhi", "New Delhi")) throw new Error("A shorter string must miss.");
  const seeded = tallyAttempts([
    { typed: "Paris", expected: "Paris" },
    { typed: "tokyo", expected: "Tokyo" },
    { typed: "  Ottawa  ", expected: "Ottawa" },
    { typed: "Sydney", expected: "Canberra" },
  ]);
  if (seeded.correct !== 3 || seeded.attempted !== 4 || seeded.percent !== 75 || seeded.line !== SEEDED_LINE) {
    throw new Error(`The four seeded attempts must file ${SEEDED_LINE}`);
  }
  if (scoreCounts(1, 3).percent !== 33) throw new Error("1 of 3 must round to 33 percent.");
  if (scoreCounts(2, 3).percent !== 67) throw new Error("2 of 3 must round to 67 percent.");
  if (scoreCounts(0, 0).line !== "0 of 0, 0 percent.") throw new Error("An empty tally must file 0 of 0, 0 percent.");
}

const start = new Date("2026-03-02T09:00:00.000Z");
function at(minutes: number) {
  return new Date(start.getTime() + minutes * 60 * 1000);
}

async function main() {
  assertRules();

  await prisma.job.deleteMany();
  await prisma.auditLog.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.scoreFiling.deleteMany();
  await prisma.attempt.deleteMany();
  await prisma.question.deleteMany();
  await prisma.contactMessage.deleteMany();
  await prisma.blogPost.deleteMany();
  await prisma.testimonial.deleteMany();
  await prisma.pricingPlan.deleteMany();
  await prisma.mediaAsset.deleteMany();
  await prisma.setting.deleteMany();
  await prisma.user.deleteMany();
  await prisma.rolePermission.deleteMany();
  await prisma.role.deleteMany();
  await prisma.permission.deleteMany();

  const permissionRows = await Promise.all(
    PERMISSIONS.map((permission) =>
      prisma.permission.create({
        data: { key: permission.key, name: permission.name, description: permission.description },
      }),
    ),
  );
  const byKey = Object.fromEntries(permissionRows.map((row) => [row.key, row]));

  const adminRole = await prisma.role.create({
    data: {
      name: "ADMIN",
      description: "Runs North Hall. Can edit roles, delete accounts, and turn scoreEnabled on or off.",
    },
  });
  const staffRole = await prisma.role.create({
    data: {
      name: "STAFF",
      description: "May add questions and read the room. Cannot edit roles or delete users.",
    },
  });
  const userRole = await prisma.role.create({
    data: {
      name: "USER",
      description: "A learner. Turns in one answer per card and reads the filed SCORE line.",
    },
  });

  const allKeys = PERMISSIONS.map((permission) => permission.key);
  const staffKeys = allKeys.filter((key) => !STAFF_EXCLUDED.includes(key as PermissionKey));

  async function grant(roleId: string, keys: readonly string[]) {
    await prisma.rolePermission.createMany({
      data: keys.map((key) => ({ roleId, permissionId: byKey[key].id })),
    });
  }
  await grant(adminRole.id, allKeys);
  await grant(staffRole.id, staffKeys);
  await grant(userRole.id, USER_PERMISSIONS);

  const adminPassword = await bcrypt.hash("Admin12345!", 10);
  const staffPassword = await bcrypt.hash("Staff12345!", 10);
  const userPassword = await bcrypt.hash("User12345!", 10);

  const admin = await prisma.user.create({
    data: {
      name: "Helen Ward",
      email: "admin@questioncard.test",
      passwordHash: adminPassword,
      phone: "555-0142",
      address: "14 North Hall",
      roleId: adminRole.id,
    },
  });
  const staff = await prisma.user.create({
    data: {
      name: "Marcus Pell",
      email: "staff@questioncard.test",
      passwordHash: staffPassword,
      phone: "555-0188",
      address: "14 North Hall, staff room",
      roleId: staffRole.id,
    },
  });
  const learner = await prisma.user.create({
    data: {
      name: "Priya Nunez",
      email: "user@questioncard.test",
      passwordHash: userPassword,
      phone: "555-0176",
      address: "8 Cedar Row",
      roleId: userRole.id,
    },
  });

  const settings: Array<[string, string]> = [
    ["companyName", "Question Card"],
    ["supportEmail", "hello@questioncard.test"],
    ["deskName", "North Hall desk"],
    ["scoreEnabled", "true"],
  ];
  for (const [key, value] of settings) {
    await prisma.setting.create({ data: { key, value } });
  }

  const cards: Array<{ subject: string; prompt: string; answer: string; authorId: string; minutes: number }> = [
    { subject: "Geography", prompt: "What is the capital city of France?", answer: "Paris", authorId: admin.id, minutes: 0 },
    { subject: "Geography", prompt: "What is the capital city of Japan?", answer: "Tokyo", authorId: admin.id, minutes: 10 },
    { subject: "Geography", prompt: "What is the capital city of Canada?", answer: "Ottawa", authorId: admin.id, minutes: 20 },
    { subject: "Geography", prompt: "What is the capital city of Australia?", answer: "Canberra", authorId: admin.id, minutes: 30 },
    { subject: "Geography", prompt: "What is the capital city of Kenya?", answer: "Nairobi", authorId: staff.id, minutes: 40 },
    { subject: "Geography", prompt: "What is the capital city of India?", answer: "New Delhi", authorId: admin.id, minutes: 50 },
    { subject: "Shapes", prompt: "How many sides does a hexagon have?", answer: "6", authorId: admin.id, minutes: 60 },
  ];

  const questions = [];
  for (const card of cards) {
    questions.push(
      await prisma.question.create({
        data: {
          subject: card.subject,
          prompt: card.prompt,
          answer: card.answer,
          authorId: card.authorId,
          createdAt: at(card.minutes),
        },
      }),
    );
  }

  const attempts = [
    { question: questions[0], typed: "Paris", minutes: 70 },
    { question: questions[1], typed: "tokyo", minutes: 80 },
    { question: questions[2], typed: "  Ottawa  ", minutes: 90 },
    { question: questions[3], typed: "Sydney", minutes: 100 },
  ];
  for (const row of attempts) {
    const matched = answersMatch(row.typed, row.question.answer);
    await prisma.attempt.create({
      data: {
        userId: learner.id,
        questionId: row.question.id,
        typed: row.typed,
        expected: row.question.answer,
        matched,
        createdAt: at(row.minutes),
      },
    });
  }

  const matches = attempts.filter((row) => answersMatch(row.typed, row.question.answer)).length;
  if (matches !== 3 || attempts.length !== 4) {
    throw new Error("Seed must store three exact matches and one miss.");
  }

  for (const post of JOURNAL) {
    await prisma.blogPost.create({
      data: { ...post, published: true },
    });
  }

  await prisma.testimonial.createMany({
    data: [
      {
        name: "Priya Nunez",
        role: "Learner, Cedar Row",
        quote:
          "I typed tokyo in lower case and the card still matched Tokyo. Sydney did not match Canberra. The filed line was 3 of 4, 75 percent.",
        sortOrder: 1,
      },
      {
        name: "Marcus Pell",
        role: "Staff, North Hall",
        quote:
          "I added the Kenya card from the staff desk. I can put a question on the board. I cannot change a role or delete an account.",
        sortOrder: 2,
      },
      {
        name: "Helen Ward",
        role: "Admin, North Hall",
        quote:
          "SCORE writes the fraction I can check with a finger. It does not invent the next question.",
        sortOrder: 3,
      },
    ],
  });

  await prisma.pricingPlan.createMany({
    data: [
      {
        name: "Learner desk",
        price: "$0",
        period: "term",
        description: "Read the board and turn in one answer per card.",
        features: "Own attempts\nOwn filed line\nOwn CSV",
        sortOrder: 1,
      },
      {
        name: "Staff room",
        price: "$12",
        period: "month",
        description: "Add questions and read every attempt in the room.",
        features: "Add question cards\nRead every attempt\nRun SCORE",
        highlighted: true,
        sortOrder: 2,
      },
      {
        name: "School office",
        price: "$36",
        period: "month",
        description: "Roles, the scoreEnabled flag, and a CSV of the whole room.",
        features: "Edit roles\nDelete accounts\nAnswer-key CSV",
        sortOrder: 3,
      },
    ],
  });

  await prisma.mediaAsset.createMany({
    data: [
      {
        name: "Navy question card",
        path: "/marks/navy-card.svg",
        mime: "image/svg+xml",
        note: "School navy rectangle used on the public hall.",
      },
      {
        name: "Chalk tick",
        path: "/marks/chalk-tick.svg",
        mime: "image/svg+xml",
        note: "Chalk mark for an exact whole-string match.",
      },
    ],
  });

  await prisma.contactMessage.create({
    data: {
      name: "Adele Cho",
      email: "adele.cho@example.com",
      subject: "Does Sydney count for Australia?",
      message:
        "Priya said the Australia card was a miss. If the stored answer is Canberra, is Sydney wrong even though it is a large Australian city? I want the whole-string rule in writing before I explain it at home.",
    },
  });

  const job = await enqueueScore(undefined, admin.id);
  if (!job) throw new Error("The seed should enqueue one SCORE job.");
  const summary = await processDueJobs();
  if (summary.completed !== 1 || summary.failed !== 0) {
    throw new Error("The seeded SCORE job should complete.");
  }

  const filing = await prisma.scoreFiling.findUnique({ where: { userId: learner.id } });
  if (!filing || filing.line !== SEEDED_LINE || filing.correct !== 3 || filing.attempted !== 4 || filing.percent !== 75) {
    throw new Error(`Priya must be filed as ${SEEDED_LINE}`);
  }
  const stored = await prisma.job.findUnique({ where: { id: job.id } });
  if (!stored || stored.status !== "completed" || stored.result !== SEEDED_LINE) {
    throw new Error("The completed SCORE job must store the filed line.");
  }
  const open = await prisma.attempt.count({ where: { questionId: { in: questions.slice(4).map((row) => row.id) } } });
  if (open !== 0) throw new Error("Kenya, India, and the hexagon must stay unanswered.");

  console.log(`Seeded Question Card. Filed ${filing.line}`);
}

main()
  .catch((error) => {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
