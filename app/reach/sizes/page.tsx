import Link from "next/link";
import { Scene } from "@/design";
import { tally } from "@/lib/store";
import { getEngagement } from "@/lib/product-metrics";
import { Bars } from "@/app/components/Bars";
import { PressChoices } from "@/app/components/PressChoices";
import { PRODUCT_PAGES } from "@/app/reach/pages";

export const dynamic = "force-dynamic";

// The visits each page has received, as counts. Rows are sorted from the most
// visits to the fewest; each row's width is its share of the largest.
export default async function ReachSizes() {
  let counts: Record<string, number> = {};
  try {
    counts = (await tally("reach-visits")).choices ?? {};
  } catch {
    counts = {};
  }
  let total = 0;
  try {
    total = await getEngagement();
  } catch {
    total = 0;
  }
  const rows = PRODUCT_PAGES.map((path) => ({ key: path, label: path, count: counts[path] ?? 0 })).sort(
    (a, b) => b.count - a.count,
  );

  return (
    <main className="pad">
      <Scene className="reach-sizes">
        <section data-element="reach.sizes" style={{ maxWidth: "48rem" }}>
          <h1 className="heading" style={{ margin: "0 0 0.75rem", textAlign: "left" }}>
            Reach by page
          </h1>
          <p style={{ margin: "0 0 2rem" }}>
            Total visits: <span className="mono" data-element="reach.sizes.total">{total}</span>
          </p>
          <div data-element="reach.sizes.rows">
            <Bars rows={rows} label="Visits by page" />
          </div>
          <div data-element="reach.sizes.visit" style={{ margin: "2.5rem 0 0" }}>
            <PressChoices
              collection="reach-visits"
              options={[{ value: "/reach/sizes", label: "Count this visit" }]}
              showCounts={false}
            />
          </div>
          <p style={{ margin: "2.5rem 0 0" }}>
            <Link href="/reach" style={{ color: "var(--era-accent)" }}>
              Back to reach
            </Link>
          </p>
        </section>
      </Scene>
    </main>
  );
}
