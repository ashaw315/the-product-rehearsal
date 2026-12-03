import Link from "next/link";
import { getAllMetrics } from "@/lib/product-metrics";
import { HOME_ELEMENTS } from "../../components/home-elements";
import { rowStyle } from "../../components/ui";

export const dynamic = "force-dynamic";

// PM-8-10: each element of the homepage, with its ink value and its type size.
// The sprint and feature counts come from getAllMetrics(), read on each render.
export default async function InkLedger() {
  let sprint = 0;
  let features = 0;
  try {
    const m = await getAllMetrics();
    sprint = m.sprintCount;
    features = m.featureCount;
  } catch {
    // The ledger still lists the elements when the metrics cannot be read.
  }
  return (
    <main className="pad" data-element="essence.ink.page">
      <section data-element="essence.ink.ledger" style={{ display: "grid", gap: "2rem", maxWidth: "48rem" }}>
        <h1 className="heading" style={{ margin: 0 }}>
          Ink and sizes
        </h1>
        <p className="mono" style={{ margin: 0 }}>
          Sprint {sprint} · {features} features
        </p>
        <div style={{ ...rowStyle, fontWeight: 500 }} className="label">
          <span>Element</span>
          <span>Ink</span>
          <span>Type size</span>
        </div>
        <ol style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {HOME_ELEMENTS.map((el) => (
            <li
              key={el.id}
              data-element={`essence.ink.row.${el.id.replace(/^home\./, "").replace(/\./g, "-")}`}
              style={{ ...rowStyle, display: "grid", gridTemplateColumns: "1fr 6rem 10rem" }}
            >
              <span>{el.name}</span>
              <span className="mono">{el.copy.length}</span>
              <span className="mono">{el.size}</span>
            </li>
          ))}
        </ol>
        <p style={{ margin: 0 }}>
          <Link href="/essence/sizes">Type and weight</Link>
        </p>
      </section>
    </main>
  );
}
