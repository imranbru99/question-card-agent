import { Flash } from "@/components/bits";
import { prisma } from "@/lib/db";
import { deletePlan, savePlan } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Prices" };

export default async function AdminPricingPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  await requirePermission("content.write");
  const query = await searchParams;
  const plans = await prisma.pricingPlan.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <div className="stack">
      <div>
        <p className="kicker">Prices</p>
        <h1>Listed prices</h1>
        <p>These cards are a menu. There is no checkout.</p>
      </div>
      <Flash saved={query.saved} error={query.error} />
      {plans.map((plan) => (
        <form key={plan.id} action={savePlan} className="panel stack-form">
          <input type="hidden" name="id" value={plan.id} />
          <label className="field">
            <span>Name</span>
            <input name="name" defaultValue={plan.name} required />
          </label>
          <label className="field">
            <span>Price</span>
            <input name="price" defaultValue={plan.price} required />
          </label>
          <label className="field">
            <span>Period</span>
            <input name="period" defaultValue={plan.period} />
          </label>
          <label className="field">
            <span>Description</span>
            <textarea name="description" defaultValue={plan.description} required rows={2} />
          </label>
          <label className="field">
            <span>Features, one per line</span>
            <textarea name="features" defaultValue={plan.features} rows={3} />
          </label>
          <label className="field">
            <span>Order</span>
            <input name="sortOrder" type="number" defaultValue={plan.sortOrder} />
          </label>
          <label className="check">
            <input type="checkbox" name="highlighted" defaultChecked={plan.highlighted} />
            <span>Highlight</span>
          </label>
          <button className="btn" type="submit">
            Save price
          </button>
        </form>
      ))}
      {plans.map((plan) => (
        <form key={`delete-${plan.id}`} action={deletePlan}>
          <input type="hidden" name="id" value={plan.id} />
          <button className="btn btn-danger" type="submit">
            Remove {plan.name}
          </button>
        </form>
      ))}
    </div>
  );
}
