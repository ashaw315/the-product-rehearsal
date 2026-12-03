import Link from "next/link";
import { Scene } from "@/design";
import { typeUsage } from "@/app/essence/elements";

// The type and weight ledger: every size and weight the homepage uses, with the
// number of its elements that use each one.
export default function TypeLedger() {
  const { sizes, weights } = typeUsage();
  const rows = (items: { value: string; count: number }[], prefix: string) => (
    <ol style={{ listStyle: "none", padding: 0, margin: 0 }}>
      {items.map((item, i) => (
        <li
          key={item.value}
          data-element={`${prefix}.${item.value.replace(/[^a-z0-9]/gi, "-")}`}
          style={{
            display: "grid",
            gridTemplateColumns: "2.5rem 1fr 6rem",
            gap: "1rem",
            padding: "0.6rem 0",
            borderTop: i === 0 ? "1px solid var(--era-ink)" : "none",
            borderBottom: "1px solid var(--era-ink)",
          }}
        >
          <span aria-hidden="true" style={{ color: "var(--era-accent)" }}>
            {i + 1}
          </span>
          <span className="mono">{item.value}</span>
          <span className="mono" style={{ textAlign: "right" }}>
            {item.count} {item.count === 1 ? "use" : "uses"}
          </span>
        </li>
      ))}
    </ol>
  );

  return (
    <main className="pad">
      <Scene className="type-ledger">
        <section data-element="essence.sizes" style={{ maxWidth: "40rem" }}>
          <h1 className="heading" style={{ margin: "0 0 2rem", textAlign: "left" }}>
            Type and weight
          </h1>
          <h2 className="label" style={{ margin: "0 0 0.75rem" }}>
            Type sizes
          </h2>
          {rows(
            sizes.map((s) => ({ value: `${s.value}rem`, count: s.count })),
            "essence.sizes.size",
          )}
          <h2 className="label" style={{ margin: "2.5rem 0 0.75rem" }}>
            Font weights
          </h2>
          {rows(
            weights.map((w) => ({ value: String(w.value), count: w.count })),
            "essence.sizes.weight",
          )}
          <p style={{ margin: "2.5rem 0 0" }}>
            <Link href="/essence/sizes/steps" data-element="essence.sizes.steps-link" style={{ color: "var(--era-accent)" }}>
              Size steps
            </Link>
          </p>
          <p style={{ margin: "1rem 0 0" }}>
            <Link href="/essence/ink" style={{ color: "var(--era-accent)" }}>
              Back to ink and sizes
            </Link>
          </p>
        </section>
      </Scene>
    </main>
  );
}
