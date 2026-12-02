import { tally } from "@/lib/store";
import { BRAND_ERAS } from "./statements";
import DayOneVote from "./DayOneVote";
import EraChanges from "./EraChanges";

export const dynamic = "force-dynamic";

// The Brand eras: the three restatements, oldest first, and the day-one vote.
// The vote's counts are read from the feature store on each server render.
export default async function BrandEras() {
  let counts: { yes: number; no: number } | null = null;
  try {
    const result = await tally("day-one-answers");
    counts = { yes: result.choices?.yes ?? 0, no: result.choices?.no ?? 0 };
  } catch {
    counts = null;
  }

  return (
    <main className="pad" data-element="brand.eras.page" style={{ maxWidth: "48rem" }}>
      <h1 className="heading" data-element="brand.eras.title" style={{ margin: "0 0 2rem" }}>
        Brand eras
      </h1>
      <ol data-element="brand.eras.list" style={{ listStyle: "none", padding: 0, margin: 0 }}>
        {BRAND_ERAS.map((era) => (
          <li key={era.name} data-element={era.element} style={{ margin: "0 0 1.5rem" }}>
            <p className="heading" style={{ margin: 0 }}>
              {era.statement}
            </p>
          </li>
        ))}
      </ol>
      <div style={{ margin: "3rem 0 0" }}>
        <EraChanges />
      </div>
      <DayOneVote initial={counts} />
    </main>
  );
}
