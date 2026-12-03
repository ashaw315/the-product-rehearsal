import Link from "next/link";
import { HOMEPAGE_ELEMENTS, slug } from "@/app/components/ink-ledger";

// Counts how many homepage elements use each value of a type field.
function uses(field: "size" | "weight"): [string, number][] {
  const counts = new Map<string, number>();
  for (const e of HOMEPAGE_ELEMENTS) counts.set(e[field], (counts.get(e[field]) ?? 0) + 1);
  return [...counts.entries()];
}

// The type sizes and weights in use on the homepage, with how many elements use
// each. It shows that the smaller, neater text is a deliberate choice.
export default function Sizes() {
  const sizes = uses("size");
  const weights = uses("weight");

  return (
    <main className="pad" data-element="essence.sizes.page" style={{ padding: "4rem 1rem", textAlign: "left" }}>
      <h1 className="heading" data-element="essence.sizes.heading" style={{ margin: "0 0 2rem" }}>
        Type sizes and weights
      </h1>
      <section
        data-element="essence.sizes.lists"
        style={{ background: "var(--era-second)", borderRadius: "8px", padding: "2rem", maxWidth: "40rem" }}
      >
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "2rem" }}>
          <div data-element="essence.sizes.sizes">
            <p className="label" style={{ margin: "0 0 0.75rem", color: "var(--era-ink)" }}>
              Sizes
            </p>
            <ul style={{ listStyle: "none", margin: 0, padding: 0, color: "var(--era-ink)" }}>
              {sizes.map(([value, n]) => (
                <li key={value} data-element={`essence.sizes.size.${slug(value.replace(/[^a-z0-9]+/gi, "-"))}`}>
                  {value}: {n} {n === 1 ? "use" : "uses"}
                </li>
              ))}
            </ul>
          </div>
          <div data-element="essence.sizes.weights">
            <p className="label" style={{ margin: "0 0 0.75rem", color: "var(--era-ink)" }}>
              Weights
            </p>
            <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
              {weights.map(([value, n]) => (
                <li key={value} data-element={`essence.sizes.weight.${value.replace(/[^a-z0-9]+/gi, "-")}`}>
                  <span style={{ color: "var(--era-accent)" }}>{value}</span>: {n} {n === 1 ? "use" : "uses"}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <p data-element="essence.sizes.back" style={{ margin: "2rem 0 0" }}>
        <Link href="/essence/ink">Back to ink and sizes</Link>
      </p>
    </main>
  );
}
