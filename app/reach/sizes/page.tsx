import { getEngagement } from "@/lib/product-metrics";
import { Press } from "../../components/Press";
import { PRODUCT_PAGES } from "../../components/product-pages";
import { readMetric } from "../../components/metric-read";
import { readTally } from "../../components/store-read";
import { rowStyle } from "../../components/ui";

export const dynamic = "force-dynamic";

// PM-8-15: every product page as a row, widest for the most visits. A row's
// width is its visits as a share of the largest count, so the largest is 100%.
export default async function ReachSizes() {
  const [visits, engagement] = await Promise.all([
    readTally("page-visits"),
    readMetric(() => getEngagement()),
  ]);
  const rows = PRODUCT_PAGES.map((page) => ({ page, n: visits.choices[page] ?? 0 })).sort((a, b) => b.n - a.n);
  const largest = Math.max(1, ...rows.map((r) => r.n));

  return (
    <main className="pad" data-element="reach.sizes.page">
      <section data-element="reach.sizes" style={{ display: "grid", gap: "2rem", maxWidth: "48rem" }}>
        <h1 className="heading" style={{ margin: 0 }}>
          Visits by page
        </h1>
        <p className="mono" style={{ margin: 0 }}>
          Total visits: {engagement}
        </p>
        <ol style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "1.25rem" }}>
          {rows.map((r) => (
            <li key={r.page} data-page={r.page} data-element="reach.sizes.row" style={{ ...rowStyle, display: "grid", gap: "0.5rem", borderBottom: "none" }}>
              <span style={{ display: "flex", justifyContent: "space-between" }}>
                <span>{r.page}</span>
                <span className="mono">{r.n}</span>
              </span>
              <span
                data-width={`${((r.n / largest) * 100).toFixed(1)}%`}
                style={{ display: "block", height: "0.75rem", background: "var(--era-accent)", width: `${((r.n / largest) * 100).toFixed(1)}%` }}
              />
            </li>
          ))}
        </ol>
        <div>
          <Press collection="page-visits" choice="/reach/sizes" label="Count this visit" initial={visits.choices["/reach/sizes"] ?? 0} />
        </div>
      </section>
    </main>
  );
}
