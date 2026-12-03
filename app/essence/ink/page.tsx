import Link from "next/link";
import { getAllMetrics } from "@/lib/product-metrics";
import { HOME_ELEMENTS } from "../../components/home-elements";
import { Press } from "../../components/Press";
import { readTally } from "../../components/store-read";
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
  const weights = [...HOME_ELEMENTS].sort((a, b) => b.copy.length - a.copy.length);
  const heaviest = Math.max(1, ...weights.map((el) => el.copy.length));
  const inkReads = await readTally("ink-reads");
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
      <section data-element="essence.ink.weight" style={{ display: "grid", gap: "1.5rem", maxWidth: "48rem", marginTop: "3rem" }}>
        <h2 className="heading" style={{ margin: 0, fontSize: "1.4rem" }}>
          Ink weight
        </h2>
        <ol style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "0.9rem" }}>
          {weights.map((el) => (
            <li key={el.id} data-element={`essence.ink.weight.${el.id.replace(/^home\./, "").replace(/\./g, "-")}`} data-ink={el.copy.length}>
              <span style={{ display: "flex", justifyContent: "space-between" }}>
                <span>{el.name}</span>
                <span className="mono">{el.copy.length}</span>
              </span>
              <span
                style={{ display: "block", height: "0.6rem", background: "var(--era-ink)", width: `${((el.copy.length / heaviest) * 100).toFixed(1)}%` }}
              />
            </li>
          ))}
        </ol>
        <Press collection="ink-reads" label="Read ink weight" initial={inkReads.total} />
      </section>
    </main>
  );
}
