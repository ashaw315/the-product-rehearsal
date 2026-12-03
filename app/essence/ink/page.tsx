import Link from "next/link";
import { getAllMetrics } from "@/lib/product-metrics";
import { HOMEPAGE_ELEMENTS, ledgerRows, slug, type Metrics } from "@/app/components/ink-ledger";

export const dynamic = "force-dynamic";

const NONE: Metrics = { sprintCount: 0, featureCount: 0, velocity: 0, engagement: 0, northStar: 0, testsPassing: 0 };

async function metrics(): Promise<Metrics> {
  try {
    return await getAllMetrics();
  } catch {
    return NONE;
  }
}

// The ink and sizes ledger: each homepage element with its ink value and type size.
export default async function InkLedger() {
  const rows = ledgerRows(await metrics());

  return (
    <main className="pad" data-element="essence.ink.page" style={{ padding: "4rem 1rem", textAlign: "left" }}>
      <h1 className="heading" data-element="essence.ink.heading" style={{ margin: "0 0 2rem" }}>
        Ink and sizes
      </h1>
      <table data-element="essence.ink.table" style={{ borderCollapse: "collapse", width: "100%", maxWidth: "48rem" }}>
        <thead>
          <tr>
            <th className="label" style={{ textAlign: "left", padding: "0.75rem 1rem 0.75rem 0" }}>
              No.
            </th>
            <th className="label" style={{ textAlign: "left", padding: "0.75rem 1rem" }}>
              Element
            </th>
            <th className="label" style={{ textAlign: "left", padding: "0.75rem 1rem" }}>
              Ink
            </th>
            <th className="label" style={{ textAlign: "left", padding: "0.75rem 0 0.75rem 1rem" }}>
              Type size
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr
              key={r.id}
              data-element={`essence.ink.${slug(r.id)}`}
              style={{ borderBottom: "1px solid var(--era-ink)" }}
            >
              <td style={{ padding: "1.25rem 1rem 1.25rem 0", color: "var(--era-accent)" }}>{i + 1}</td>
              <td style={{ padding: "1.25rem 1rem", color: "var(--era-ink)" }}>
                {r.label} <span className="mono">{r.id}</span>
              </td>
              <td style={{ padding: "1.25rem 1rem", color: "var(--era-ink)" }}>{r.inkText}</td>
              <td style={{ padding: "1.25rem 0 1.25rem 1rem", color: "var(--era-ink)" }}>{r.size}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p data-element="essence.ink.count" style={{ margin: "2rem 0 0" }}>
        {HOMEPAGE_ELEMENTS.length} homepage elements
      </p>
      <p data-element="essence.ink.links" style={{ margin: "1.5rem 0 0" }}>
        <Link href="/" data-element="essence.ink.home">
          Back to the homepage
        </Link>
      </p>
      <p data-element="essence.ink.sizes-link" style={{ margin: "1rem 0 0" }}>
        <Link href="/essence/sizes">Type sizes and weights</Link>
      </p>
    </main>
  );
}
