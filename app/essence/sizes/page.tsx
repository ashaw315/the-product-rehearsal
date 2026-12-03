import Link from "next/link";
import { HOME_ELEMENTS } from "../../components/home-elements";
import { rowStyle } from "../../components/ui";

export const dynamic = "force-dynamic";

// Counts how many homepage elements use each value of a field.
function countUses(values: string[]): [string, number][] {
  const counts = new Map<string, number>();
  for (const v of values) counts.set(v, (counts.get(v) ?? 0) + 1);
  return [...counts.entries()].sort((a, b) => b[1] - a[1]);
}

// PM-8-11: the type sizes and weights the homepage uses, with the count of uses.
export default function SizesLedger() {
  const sizes = countUses(HOME_ELEMENTS.map((el) => el.size));
  const weights = countUses(HOME_ELEMENTS.map((el) => el.weight));
  return (
    <main className="pad" data-element="essence.sizes.page">
      <section data-element="essence.sizes.list" style={{ display: "grid", gap: "2.5rem", maxWidth: "40rem" }}>
        <h1 className="heading" style={{ margin: 0 }}>
          Type sizes and weights
        </h1>
        <div data-element="essence.sizes.sizes">
          <p className="label" style={{ margin: "0 0 0.75rem" }}>
            Sizes
          </p>
          <ol style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {sizes.map(([size, n]) => (
              <li key={size} style={{ ...rowStyle, borderBottom: "none", padding: "0.5rem 0" }}>
                <span className="mono">{size}</span>
                <span className="mono">{n} uses</span>
              </li>
            ))}
          </ol>
        </div>
        <div data-element="essence.sizes.weights">
          <p className="label" style={{ margin: "0 0 0.75rem" }}>
            Weights
          </p>
          <ol style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {weights.map(([weight, n]) => (
              <li key={weight} style={{ ...rowStyle, borderBottom: "none", padding: "0.5rem 0" }}>
                <span>{weight}</span>
                <span className="mono">{n} uses</span>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <p style={{ margin: "2rem 0 0" }}>
        <Link href="/essence/sizes/steps">Check the three size steps</Link>
      </p>
    </main>
  );
}
