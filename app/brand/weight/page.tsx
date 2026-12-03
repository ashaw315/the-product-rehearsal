import Link from "next/link";
import { Scene } from "@/design";
import { getSprintCount } from "@/lib/product-metrics";
import { PressChoices } from "@/app/components/PressChoices";
import { BRAND_ERAS, DAY_ONE_QUESTION } from "@/app/brand/eras-data";

export const dynamic = "force-dynamic";

// The sprints each era holds. The first two are set; the newest era holds the
// rest of the record, so the cards grow with getSprintCount().
function sprintsHeld(sprintCount: number): number[] {
  return [1, 2, Math.max(1, sprintCount - 3)];
}

// Each era as a card sized by the sprints it holds, largest first. The day-one
// vote is the first entry and is shown as it was set.
export default async function BrandWeight() {
  let sprintCount = 0;
  try {
    sprintCount = await getSprintCount();
  } catch {
    sprintCount = 0;
  }
  const held = sprintsHeld(sprintCount);
  const max = Math.max(...held);
  const cards = BRAND_ERAS.map((era, i) => ({ era, sprints: held[i] }))
    .sort((a, b) => b.sprints - a.sprints);

  return (
    <main className="pad">
      <Scene className="brand-weight">
        <section data-element="brand.weight" style={{ maxWidth: "46rem" }}>
          <h1 className="heading" style={{ margin: "0 0 2rem", textAlign: "left" }}>
            Weight of the brand
          </h1>
          <ol style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "1.25rem" }}>
            <li
              data-element="brand.weight.day-one"
              style={{ padding: "1rem 1.25rem", border: "1px solid var(--era-ink)", borderRadius: "8px", background: "var(--era-ground)" }}
            >
              <p className="label" style={{ margin: "0 0 0.4rem" }}>
                <span aria-hidden="true" style={{ color: "var(--era-accent)", marginRight: "0.5rem" }}>
                  1
                </span>
                Day-one vote
              </p>
              <p style={{ margin: 0 }}>{DAY_ONE_QUESTION}</p>
            </li>
            {cards.map(({ era, sprints }, i) => {
              const width = max > 0 ? Math.round((sprints / max) * 10000) / 100 : 0;
              return (
                <li
                  key={era.name}
                  data-element={`brand.weight.${era.name.toLowerCase().replace(/ /g, "-")}`}
                  data-width={width}
                  style={{
                    width: `${width}%`,
                    minWidth: "14rem",
                    padding: "1rem 1.25rem",
                    borderRadius: "8px",
                    border: "1px solid var(--era-ink)",
                    background: i === 0 ? "var(--era-second)" : "var(--era-ground)",
                  }}
                >
                  <p className="label" style={{ margin: "0 0 0.4rem" }}>
                    <span aria-hidden="true" style={{ color: "var(--era-accent)", marginRight: "0.5rem" }}>
                      {i + 2}
                    </span>
                    {era.name}
                  </p>
                  <p className="mono" style={{ margin: "0 0 0.75rem" }}>
                    {sprints} {sprints === 1 ? "sprint" : "sprints"}
                  </p>
                  <PressChoices
                    collection="brand-era-size"
                    options={[{ value: era.name, label: "Size this era" }]}
                    showCounts={false}
                  />
                </li>
              );
            })}
          </ol>
          <p style={{ margin: "2.5rem 0 0" }}>
            <Link href="/brand/eras" style={{ color: "var(--era-accent)" }}>
              Back to brand eras
            </Link>
          </p>
        </section>
      </Scene>
    </main>
  );
}
