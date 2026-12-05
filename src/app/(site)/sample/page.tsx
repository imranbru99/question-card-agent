import { ChalkCard } from "@/components/bits";
import { SEEDED_LINE } from "@/lib/score";

export const metadata = {
  title: "Sample",
  description: "The four seeded attempts: three exact matches and one miss, filed as 3 of 4, 75 percent.",
};

const rows = [
  ["France", "What is the capital city of France?", "Paris", "Paris", "Exact match"],
  ["Japan", "What is the capital city of Japan?", "Tokyo", "tokyo", "Exact match"],
  ["Canada", "What is the capital city of Canada?", "Ottawa", "Ottawa, with spaces at both ends", "Exact match"],
  ["Australia", "What is the capital city of Australia?", "Canberra", "Sydney", "Not a match"],
];

export default function SamplePage() {
  return (
    <div className="stack">
      <article className="prose">
        <p className="kicker">Sample</p>
        <h1>Four attempts, one filed line</h1>
        <p>
          Priya Nunez, user@questioncard.test, turned in these four cards. Kenya, India, and the hexagon were still
          blank, so they are not in the fraction. SCORE filed {SEEDED_LINE}
        </p>
      </article>
      <div className="grid-2">
        <ChalkCard subject="Geography" prompt="What is the capital city of Canada?" written="Ottawa" mark="Exact match" />
        <ChalkCard subject="Geography" prompt="What is the capital city of Australia?" written="Sydney" mark="Not a match" />
      </div>
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>Subject</th>
              <th>Question</th>
              <th>Stored answer</th>
              <th>Typed</th>
              <th>Result</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row[0]}>
                {row.map((cell, index) => (
                  <td key={`${row[0]}-${index}`}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Open cards you can still check: the capital of Kenya is Nairobi, the capital of India is New Delhi, and a
        hexagon has 6 sides. Delhi would miss New Delhi. The word six would miss 6.
      </p>
    </div>
  );
}
