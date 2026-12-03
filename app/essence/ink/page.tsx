import Link from "next/link";
import { Scene } from "@/design";
import { getAllMetrics } from "@/lib/product-metrics";
import { HOME_ELEMENTS, inkValue } from "@/app/essence/elements";

export const dynamic = "force-dynamic";

// The ink and sizes ledger: each homepage element with its ink value and type size.
export default async function InkLedger() {
  let sprintCount = 0;
  try {
    sprintCount = (await getAllMetrics()).sprintCount;
  } catch {
    sprintCount = 0;
  }

  return (
    <main className="pad">
      <Scene className="ink-ledger">
        <section data-element="essence.ink" style={{ maxWidth: "48rem" }}>
          <h1 className="heading" style={{ margin: "0 0 0.5rem", textAlign: "left" }}>
            Ink and sizes
          </h1>
          <p style={{ margin: "0 0 2rem" }}>
            Read at sprint <span className="mono">{sprintCount}</span>. Each row is one element of the homepage.
          </p>
          <ol style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {HOME_ELEMENTS.map((e, i) => (
              <li
                key={e.id}
                data-element={`essence.ink.${e.id.replace(/^home\./, "home-")}`}
                style={{
                  display: "grid",
                  gridTemplateColumns: "2.5rem 1fr 8rem 7rem",
                  gap: "1rem",
                  alignItems: "baseline",
                  padding: "1rem 0",
                  borderTop: "1px solid var(--era-ink)",
                }}
              >
                <span aria-hidden="true" style={{ color: "var(--era-accent)" }}>
                  {i + 1}
                </span>
                <span>{e.label}</span>
                <span className="mono">ink {inkValue(e).toFixed(3)}</span>
                <span className="mono">size {e.size}rem</span>
              </li>
            ))}
          </ol>
          <p style={{ margin: "2.5rem 0 0", display: "flex", gap: "1.5rem", flexWrap: "wrap" }}>
            <Link href="/essence/sizes" style={{ color: "var(--era-accent)" }}>
              Type and weight
            </Link>
            <Link href="/" style={{ color: "var(--era-accent)" }}>
              Back to the homepage
            </Link>
          </p>
        </section>
      </Scene>
    </main>
  );
}
