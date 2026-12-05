import { SEEDED_LINE } from "@/lib/score";

export const metadata = {
  title: "About",
  description: "Question Card is the North Hall board for one question and one correct answer, filed as a whole percent.",
};

export default function AboutPage() {
  return (
    <article className="prose">
      <p className="kicker">About</p>
      <h1>A school card, not a talking grader</h1>
      <p>
        Question Card started on the North Hall desk because Helen Ward wanted a board a learner could check with a
        map. The prompt is written by a person. The correct answer is one string, also written by a person. Nothing
        on this site asks a model to invent the next card.
      </p>
      <p>
        Priya Nunez is the seeded learner. She turned in four cards: France, Japan, Canada, and Australia. Three
        matched. Sydney did not match Canberra. SCORE filed {SEEDED_LINE}
      </p>
      <p>
        Marcus Pell is staff. He may add questions. He added the capital of Kenya. He cannot edit roles and he cannot
        delete users. Those refusals live in the server actions, not only in the buttons that are hidden.
      </p>
      <p>
        The palette is chalk white on school navy. A light hall and a dark hall share the same card: navy ground,
        chalk writing, and a line to write on. The dark and light toggle is on every public page, the desk, and admin.
      </p>
    </article>
  );
}
