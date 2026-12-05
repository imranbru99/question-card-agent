export const JOURNAL = [
  {
    slug: "whole-card-match",
    title: "A capital has to match the whole card",
    excerpt:
      "Question Card compares the typed answer with one stored answer. Trim the ends, ignore letter case, and require the whole string.",
    authorName: "Helen Ward",
    publishedAt: new Date("2026-03-04T09:00:00.000Z"),
    content: `North Hall keeps one correct answer on each question card. The learner writes on the chalk line. SCORE does not grade an essay and it does not invent a question. A person wrote the prompt and the answer before the card went on the board.

The match rule is short. Take the typed answer and the stored answer. Remove spaces at the start and the end. Compare the rest without regard to capital letters. The whole remaining string has to be the same. Paris matches paris. A typed line with spaces around Ottawa still matches Ottawa. Paris, France does not match Paris, because the comma and the country are part of the string. Delhi does not match New Delhi.

The seeded board uses cities a reader can check. The capital of France is Paris. The capital of Japan is Tokyo. The capital of Canada is Ottawa. The capital of Australia is Canberra, which is why Sydney is a miss. Those four cards are the attempts behind the filed line.

A later card asks for the capital of India and stores New Delhi. Typing Delhi would miss, even though Delhi is the city people often mean. The card is teaching the whole-string rule, not a partial search. Another open card asks how many sides a hexagon has. The stored answer is 6. Six would miss, because the characters are not the same string.

Staff may add a card. Marcus Pell added the capital of Kenya, Nairobi, from the staff desk. Adding a card does not file a score. A score appears only after a learner turns an answer in and SCORE runs.`,
  },
  {
    slug: "three-of-four",
    title: "How SCORE writes 3 of 4, 75 percent",
    excerpt:
      "Correct attempts divided by attempted cards, times 100, rounded to a whole number. The seeded learner files 3 of 4, 75 percent.",
    authorName: "Helen Ward",
    publishedAt: new Date("2026-03-06T09:00:00.000Z"),
    content: `Priya Nunez turned in four cards. Paris matched Paris. The lower-case word tokyo matched Tokyo. Ottawa with spaces at both ends matched Ottawa. Sydney did not match Canberra. That is three exact matches and one miss.

SCORE counts cards that were turned in. It does not count a card that is still blank. Open cards for Kenya, India, and the hexagon stay off the fraction until someone writes an answer. The seeded filing is therefore 3 of 4, not 3 of 7.

The percent is correct divided by attempted, multiplied by 100, then rounded to a whole number. Three divided by four is 75 exactly, so the line is 3 of 4, 75 percent. One of three rounds to 33 percent. Two of three rounds to 67 percent. Zero attempts file as 0 of 0, 0 percent, and only when a job names that learner.

The live tally on the desk uses the same function as the job. The filed line is the sentence stored when SCORE last ran. If scoreEnabled is on, a new attempt waits in the queue until the admin button or npm run jobs processes it. Until then the desk can show a fresh tally beside the last filed sentence.

The sentence always has the same shape: the correct count, the word of, the attempted count, a comma, the percent, and the word percent with a full stop. There is no letter grade and no partial credit.`,
  },
  {
    slug: "score-enabled-switch",
    title: "What the scoreEnabled switch changes",
    excerpt:
      "scoreEnabled is a setting. When it is off, SCORE finishes and leaves every stored line where it was.",
    authorName: "Helen Ward",
    publishedAt: new Date("2026-03-09T09:00:00.000Z"),
    content: `The North Hall desk has one flag named scoreEnabled. It starts on. While it is on, SCORE reads the attempts, applies the trim and case rule again, and writes a new line for each learner in the job.

Turn the flag off from the admin settings page and the next SCORE job still completes. Its result says that scoreEnabled is off and that stored lines were left as filed. Notices are not written. The last line, including 3 of 4, 75 percent for the seeded learner, stays on the record.

The flag does not hide the board. Learners can still read a question and turn in an answer. The match mark on that card is computed when the answer is saved, so the learner can see Exact match or Not a match without waiting for the job. The filed sentence changes only when SCORE runs with the flag on.

There is no live model behind the flag. Question Card never generates a prompt, never calls out for a grade, and never rewrites an answer into a nicer sentence. The correct answer is the string an admin or a staff member typed.

Staff can add questions and can run the queue. Staff cannot edit roles and cannot delete users. Those two actions are refused in the server actions even if a form is altered. Role changes and account deletion stay with an admin.`,
  },
];
