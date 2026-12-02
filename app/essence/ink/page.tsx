import Link from "next/link";
import { getAllMetrics } from "@/lib/product-metrics";
import { faceOnly } from "@/app/components/craft";
import { HOME_ELEMENTS, SIZES, inkOf } from "./elements";

export const dynamic = "force-dynamic";

// The ledger reads the product's metrics once, for the sprint it was measured at.
async function measured(): Promise<{ sprintCount: number; northStar: number } | null> {
  try {
    const { sprintCount, northStar } = await getAllMetrics();
    return { sprintCount, northStar };
  } catch {
    return null;
  }
}

// /essence/ink: what the homepage is made of. Each element with its ink and its
// type size. Values are derived here; nothing is written anywhere.
export default async function InkLedger() {
  const metrics = await measured();
  const rows = HOME_ELEMENTS.map((el) => ({ ...el, ink: inkOf(el.text) }));
  const totalInk = rows.reduce((sum, r) => sum + r.ink, 0);

  return (
    <main className="pad">
      <section data-element="essence.ink" style={{ ...faceOnly, maxWidth: "64rem" }}>
        <h1 className="heading" style={{ margin: "0 0 0.75rem" }}>
          Ink and sizes
        </h1>
        <p className="label" style={{ margin: "0 0 1.5rem" }}>
          {metrics ? `Measured at sprint ${metrics.sprintCount} · north star ${metrics.northStar}` : "Measured when the store is reachable"} · total ink{" "}
          {totalInk}
        </p>
        <ol style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "0.75rem" }}>
          {rows.map((r) => (
            <li
              key={r.id}
              data-element={`essence.ink.row.${r.id.replace(/^home\./, "").replace(/\./g, "-")}`}
              className="panel"
              style={{ display: "grid", gridTemplateColumns: "minmax(0, 2fr) 1fr 1fr", gap: "1rem", alignItems: "baseline", fontSize: "1.1rem" }}
            >
              <span className="mono">{r.id}</span>
              <span style={{ textAlign: "right" }}>
                ink <span className="mono">{r.ink}</span>
              </span>
              <span style={{ textAlign: "right" }}>
                size <span className="mono">{SIZES[r.size]}</span>
              </span>
            </li>
          ))}
        </ol>
        <p style={{ margin: "2rem 0 0" }}>
          <Link href="/essence/sizes" data-element="essence.ink.sizes-link">
            Type and weight ledger
          </Link>
        </p>
      </section>
    </main>
  );
}
