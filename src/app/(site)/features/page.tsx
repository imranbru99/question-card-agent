export const metadata = {
  title: "Features",
  description: "Question cards, whole-string match, SCORE, scoreEnabled, CSV, journal, and a dark and light hall.",
};

const features = [
  ["Question cards", "A person writes one question and one correct answer. The board does not generate either."],
  ["Whole-string match", "Trim the ends, ignore letter case, and compare the entire remaining string."],
  ["SCORE", "Files correct of attempted, then the percent. The seeded line is 3 of 4, 75 percent."],
  ["scoreEnabled", "When the flag is off, SCORE finishes without rewriting stored lines."],
  ["Roles", "ADMIN, STAFF, and USER. Staff may add questions. Staff cannot edit roles or delete users."],
  ["Jobs", "Run the queue from the admin button or from npm run jobs. There is no Redis."],
  ["CSV", "Learners download their attempts and filed line. Staff and admin can download the room, including the answer key."],
  ["Journal", "Posts explain the match rule, the rounding, and the flag. They are stored in the database."],
  ["Dark and light", "Chalk white on school navy in both themes. The toggle is remembered in this browser."],
];

export default function FeaturesPage() {
  return (
    <div className="stack">
      <div>
        <p className="kicker">Features</p>
        <h1>What the desk actually does</h1>
      </div>
      <div className="grid-2">
        {features.map(([title, body]) => (
          <article className="panel" key={title}>
            <h2>{title}</h2>
            <p>{body}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
