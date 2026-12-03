import Link from "next/link";
import { Frame } from "@/app/components/Frame";
import { rule } from "@/app/components/styles";
import { HOME_ELEMENTS } from "../ink/ledger";

export const dynamic = "force-dynamic";

// The weights the homepage is set in, with how many of its elements use each.
const WEIGHTS = [
  { name: "Era weight, the current cut", uses: 2 },
  { name: "Label weight, medium", uses: 1 },
  { name: "Body weight, regular", uses: 3 },
];

// /essence/sizes: the type sizes and weights in use, so the smaller, neater
// text can be seen as a deliberate choice. The list is half the ledger's width.
export default function EssenceSizes() {
  const sizes = HOME_ELEMENTS.map((e) => e.size);
  const counted = [...new Set(sizes)].map((size) => ({ size, uses: sizes.filter((s) => s === size).length }));

  return (
    <Frame element="essence.sizes.page">
      <h1 className="heading" style={{ margin: "0 0 2rem", color: "var(--era-ink)" }}>
        Type and weight
      </h1>
      <section data-element="essence.sizes.list" style={{ maxWidth: "50%", minWidth: "18rem" }}>
        <h2 className="label" style={{ margin: "0 0 0.5rem", color: "var(--era-accent)" }}>
          Type sizes
        </h2>
        <ol style={{ listStyle: "none", padding: 0, margin: "0 0 2rem", borderTop: rule }}>
          {counted.map((c, i) => (
            <li key={c.size} data-element="essence.sizes.size" style={{ borderBottom: rule, padding: "0.5rem 0", color: "var(--era-ink)" }}>
              <span className="mono" style={{ color: "var(--era-accent)", marginRight: "0.75rem" }}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="mono">{c.size}</span> · {c.uses} {c.uses === 1 ? "use" : "uses"}
            </li>
          ))}
        </ol>
        <h2 className="label" style={{ margin: "0 0 0.5rem", color: "var(--era-accent)" }}>
          Font weights
        </h2>
        <ol style={{ listStyle: "none", padding: 0, margin: 0, borderTop: rule }}>
          {WEIGHTS.map((w, i) => (
            <li key={w.name} data-element="essence.sizes.weight" style={{ borderBottom: rule, padding: "0.5rem 0", color: "var(--era-ink)" }}>
              <span className="mono" style={{ color: "var(--era-accent)", marginRight: "0.75rem" }}>
                {String(i + 1).padStart(2, "0")}
              </span>
              {w.name} · {w.uses} {w.uses === 1 ? "use" : "uses"}
            </li>
          ))}
        </ol>
      </section>
      <p style={{ marginTop: "2rem" }}>
        <Link href="/essence/sizes/steps" data-element="essence.sizes.steps-link" style={{ color: "var(--era-accent)" }}>
          Check the three size steps
        </Link>
      </p>
      <p style={{ marginTop: "1rem" }}>
        <Link href="/essence/ink" data-element="essence.sizes.back">
          Back to the ink ledger
        </Link>
      </p>
    </Frame>
  );
}
