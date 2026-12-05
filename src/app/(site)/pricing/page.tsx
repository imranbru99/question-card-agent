import { prisma } from "@/lib/db";

export const metadata = {
  title: "Pricing",
  description: "Listed prices for a learner desk, a staff room, and a school office. Question Card has no checkout.",
};

export default async function PricingPage() {
  const plans = await prisma.pricingPlan.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <div className="stack">
      <div className="prose">
        <p className="kicker">Pricing</p>
        <h1>A menu, not a checkout</h1>
        <p>
          These cards are the prices North Hall lists. There is no payment form on this site, no card capture, and
          no invoice upload. Ask the desk if you want a room opened.
        </p>
      </div>
      <div className="grid-3">
        {plans.map((plan) => (
          <article className="price" key={plan.id}>
            <h2>{plan.name}</h2>
            <p className="cost">
              {plan.price} <span className="small muted">/ {plan.period}</span>
            </p>
            <p>{plan.description}</p>
            <ul>
              {plan.features.split("\n").filter(Boolean).map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}
