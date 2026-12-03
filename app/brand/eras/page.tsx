import Link from "next/link";
import { Scene } from "@/design";
import { tally, type Tally } from "@/lib/store";
import { PressChoices } from "@/app/components/PressChoices";
import { BRAND_ERAS, DAY_ONE_QUESTION } from "@/app/brand/eras-data";

export const dynamic = "force-dynamic";

// The day-one answers, read on every render. Nothing else is stored.
async function readDayOne(): Promise<Record<string, number>> {
  try {
    const t: Tally = await tally("day-one-answers");
    return { yes: t.choices?.yes ?? 0, no: t.choices?.no ?? 0 };
  } catch {
    return { yes: 0, no: 0 };
  }
}

// The Brand eras, oldest first, with the day-one vote as the one main action.
export default async function BrandEras() {
  const counts = await readDayOne();

  return (
    <main className="pad">
      <Scene className="brand-eras">
        <section data-element="brand.eras" style={{ maxWidth: "46rem" }}>
          <h1 className="heading" style={{ margin: "0 0 2.5rem", textAlign: "left" }}>
            Brand eras
          </h1>
          <ol style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "2.5rem" }}>
            {BRAND_ERAS.map((era, i) => (
              <li key={era.name} data-element={`brand.eras.${era.name.toLowerCase().replace(/ /g, "-")}`}>
                <p className="label" style={{ margin: "0 0 0.5rem" }}>
                  <span aria-hidden="true" style={{ color: "var(--era-accent)", marginRight: "0.5rem" }}>
                    {i + 1}
                  </span>
                  {era.name}
                </p>
                <p style={{ margin: 0, fontSize: "1.5rem", lineHeight: 1.35 }}>{era.statement}</p>
              </li>
            ))}
          </ol>
          <section data-element="brand.eras.day-one" style={{ margin: "3.5rem 0 0", borderTop: "1px solid var(--era-ink)", paddingTop: "1.5rem" }}>
            <p style={{ margin: "0 0 1.25rem", fontSize: "1.25rem" }}>{DAY_ONE_QUESTION}</p>
            <PressChoices
              collection="day-one-answers"
              initial={counts}
              row
              options={[
                { value: "yes", label: "Yes", accent: true },
                { value: "no", label: "No" },
              ]}
            />
          </section>
          <p style={{ margin: "2.5rem 0 0" }}>
            <Link href="/" style={{ color: "var(--era-accent)" }}>
              Back to the homepage
            </Link>
          </p>
        </section>
      </Scene>
    </main>
  );
}
