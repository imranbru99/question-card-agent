import { ChalkCard } from "@/components/bits";
import { prisma } from "@/lib/db";
import { SEEDED_LINE } from "@/lib/score";
import { publicBrand } from "@/lib/settings";

export const metadata = {
  title: "Chalk on school navy",
  description:
    "Question Card is a navy board with one question and one correct answer. Learners type an answer. SCORE files correct of attempted as a whole percent.",
};

export default async function HomePage() {
  const brand = await publicBrand();
  let quotes: { id: string; name: string; role: string; quote: string }[] = [];
  try {
    quotes = await prisma.testimonial.findMany({
      where: { published: true },
      orderBy: { sortOrder: "asc" },
    });
  } catch {
    quotes = [];
  }

  return (
    <div className="stack">
      <section className="hero">
        <div>
          <p className="kicker">{brand.deskName}</p>
          <h1>One question. One answer. Chalk on navy.</h1>
          <p>
            An admin writes the question and the correct answer. A learner types an answer. The match is the whole
            string after trim, ignoring letter case. SCORE files a line you can read aloud: {SEEDED_LINE}
          </p>
          <p className="muted">
            {brand.companyName} does not generate questions and does not call a live model. {brand.scoreEnabled ? "scoreEnabled is on." : "scoreEnabled is off, so SCORE leaves stored lines as filed."}
          </p>
          <p className="link-row">
            <a className="btn" href="/sample">
              See the four attempts
            </a>
            <a className="btn btn-ghost" href="/scoring">
              How the percent is filed
            </a>
          </p>
        </div>
        <ChalkCard
          subject="Geography"
          prompt="What is the capital city of France?"
          written="Paris"
          mark="Exact match"
        />
      </section>
      <section className="grid-3">
        <article className="panel">
          <h2>Write the card</h2>
          <p>Staff may add a question. The Kenya card on the seeded board was added from the staff desk. The answer is Nairobi.</p>
        </article>
        <article className="panel">
          <h2>Turn it in</h2>
          <p>Priya typed tokyo, and the card matched Tokyo. She typed Sydney on the Australia card. Canberra was the stored answer, so that card missed.</p>
        </article>
        <article className="panel">
          <h2>File the line</h2>
          <p>Three matches out of four attempts is {SEEDED_LINE} Open cards stay off the fraction until someone writes on them.</p>
        </article>
      </section>
      {quotes.length ? (
        <section className="stack">
          <h2>From the hall</h2>
          <div className="grid-3">
            {quotes.map((quote) => (
              <blockquote className="quote" key={quote.id}>
                <p>{quote.quote}</p>
                <footer>
                  {quote.name}, {quote.role}
                </footer>
              </blockquote>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
