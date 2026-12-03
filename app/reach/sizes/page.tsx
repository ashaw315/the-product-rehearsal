import { getEngagement } from "@/lib/product-metrics";
import CountPress from "@/app/components/CountPress";
import { PRODUCT_PAGES, pageSlug } from "@/app/components/product-pages";
import { readTally } from "@/app/components/read-tally";

export const dynamic = "force-dynamic";

const PAGE = "/reach/sizes";

async function totalEngagement(): Promise<number> {
  try {
    return await getEngagement();
  } catch {
    return 0;
  }
}

// Each product page as a row, widest first. A row's width is its share of the
// most-visited page, so the most-visited row is 100 percent wide.
export default async function ReachSizes() {
  const [visits, total] = await Promise.all([readTally("page-visits"), totalEngagement()]);
  const rows = PRODUCT_PAGES.map((path) => ({ path, visits: visits.choices?.[path] ?? 0 })).sort(
    (a, b) => b.visits - a.visits,
  );
  const largest = Math.max(0, ...rows.map((r) => r.visits));

  return (
    <main className="pad" data-element="reach.sizes.page" style={{ padding: "4rem 1rem", textAlign: "left" }}>
      <h1 className="heading" data-element="reach.sizes.heading" style={{ margin: "0 0 2rem" }}>
        Page sizes
      </h1>
      <p className="prose" data-element="reach.sizes.total" style={{ margin: "0 0 2rem" }}>
        Total visits: {total}
      </p>
      <ol data-element="reach.sizes.rows" style={{ listStyle: "none", margin: 0, padding: 0, maxWidth: "40rem" }}>
        {rows.map((r) => (
          <li
            key={r.path}
            data-element={`reach.sizes.row.${pageSlug(r.path)}`}
            style={{ padding: "0.75rem 0", borderTop: "1px solid var(--era-ink)" }}
          >
            <p className="label" style={{ margin: "0 0 0.5rem", color: "var(--era-ink)" }}>
              {r.path}
            </p>
            <div
              style={{
                width: `${largest > 0 ? Math.round((r.visits / largest) * 1000) / 10 : 0}%`,
                height: "0.75rem",
                background: "var(--era-ink)",
              }}
            />
          </li>
        ))}
      </ol>
      <div data-element="reach.sizes.press" style={{ margin: "3rem 0 0" }}>
        <CountPress
          element="reach.sizes.count"
          collection="page-visits"
          choice={PAGE}
          label="Count this visit"
          initial={visits.choices?.[PAGE] ?? 0}
          caption="visits to this page so far"
        />
      </div>
    </main>
  );
}
