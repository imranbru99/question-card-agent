# Question Card

Question Card is a school navy board with chalk white writing. An admin writes a question and one correct answer. A learner types an answer. The match is the whole string after trim, compared without regard to letter case.

`SCORE` files a sentence in the form `<correct> of <attempted>, <percent> percent.` The seeded learner is filed as `3 of 4, 75 percent.` When `scoreEnabled` is off, the job completes and leaves stored lines as filed.

The workspace folder is `apps/question-card-agent`. The product name is Question Card. There is no live model and no generated question.

Website: https://imrandev.bd

## Features

- **Question cards.** A person writes one question and one correct answer. The board does not generate either.
- **Whole-string match.** Trim the ends, ignore letter case, and compare the entire remaining string.
- **SCORE.** Files correct of attempted, then the percent. The seeded line is 3 of 4, 75 percent.
- **scoreEnabled.** When the flag is off, SCORE finishes without rewriting stored lines.
- **Roles.** ADMIN, STAFF, and USER. Staff may add questions. Staff cannot edit roles or delete users.
- **Jobs.** Run the queue from the admin button or from npm run jobs. There is no Redis.
- **CSV.** Learners download their attempts and filed line. Staff and admin can download the room, including the answer key.
- **Journal.** Posts explain the match rule, the rounding, and the flag. They are stored in the database.
- **Dark and light.** Chalk white on school navy in both themes. The toggle is remembered in this browser.

## Stack

Next.js 15 App Router, TypeScript, Tailwind CSS, ESLint, Prisma with SQLite at `prisma/dev.db`, bcryptjs, and jose (HS256 httpOnly JWT). Middleware protects the desk, admin, and CSV routes. Roles are ADMIN, STAFF, and USER. Staff may add questions. Staff server actions cannot edit roles or delete users.

There is no Redis, email delivery, checkout, file upload, or live model.

## Setup

```bash
cd apps/question-card-agent
npm install
npx prisma migrate deploy
npx prisma db seed
npm run dev
```

Copy `.env.example` to `.env` if you do not already have one. `JWT_SECRET` must be at least 32 characters.

Process the queue without the admin button:

```bash
npm run jobs
```

The admin jobs page has a **Run due jobs** button that processes the same queue.

## Sign in

| Role | Email | Password |
| --- | --- | --- |
| Admin | admin@questioncard.test | Admin12345! |
| Staff | staff@questioncard.test | Staff12345! |
| Learner | user@questioncard.test | User12345! |

## Seeded cards

Priya Nunez (`user@questioncard.test`) turned in four cards. Three are exact matches and one is a miss:

- Capital of France is Paris. She typed Paris. Match.
- Capital of Japan is Tokyo. She typed tokyo. Match.
- Capital of Canada is Ottawa. She typed Ottawa with spaces at both ends. Match.
- Capital of Australia is Canberra. She typed Sydney. Miss.

`SCORE` filed `3 of 4, 75 percent.` Kenya (Nairobi), India (New Delhi), and the hexagon (6) are still open, so they are not in the fraction. Marcus Pell added the Kenya card from the staff desk. `scoreEnabled` starts on. The seed runs one `SCORE` job and leaves that job completed.

## SCORE

The job reads every learner who has an attempt, or one learner when the payload includes `userId`. A match is `trim` plus case-insensitive whole-string equality. The percent is correct divided by attempted, times 100, rounded to a whole number. One of three is 33 percent. Two of three is 67 percent. The audit log does not copy the correct answer.

## Contact
Imran Ahmed
Email: me@imrandev.bd
GitHub: https://github.com/imranbru99
