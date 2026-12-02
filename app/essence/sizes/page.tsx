import Link from "next/link";
import { faceOnly } from "@/app/components/craft";
import { HOME_ELEMENTS, SIZES, WEIGHTS, type SizeName, type WeightName } from "../ink/elements";

// /essence/sizes: the type sizes and weights the homepage uses, with how many
// of its elements set each one. Smaller, neater text is a choice shown here.
export default function TypeLedger() {
  const sizes = (Object.keys(SIZES) as SizeName[])
    .map((name) => ({ name, value: SIZES[name], uses: HOME_ELEMENTS.filter((e) => e.size === name).length }))
    .filter((s) => s.uses > 0);
  const weights = WEIGHTS.map((name: WeightName) => ({ name, uses: HOME_ELEMENTS.filter((e) => e.weight === name).length }));

  return (
    <main className="pad">
      <section data-element="essence.sizes" style={{ ...faceOnly, maxWidth: "64rem" }}>
        <h1 className="heading" style={{ margin: "0 0 1.5rem" }}>
          Type sizes and weights
        </h1>
        <h2 className="label" style={{ margin: "0 0 0.75rem" }}>
          Sizes
        </h2>
        <ol style={{ listStyle: "none", padding: 0, margin: "0 0 2rem", display: "grid", gap: "0.75rem" }}>
          {sizes.map((s) => (
            <li key={s.name} data-element={`essence.sizes.size.${s.name}`} style={{ fontSize: "1.25rem", display: "flex", gap: "1rem", flexWrap: "wrap" }}>
              <span className="mono">{s.name}</span>
              <span>
                size <span className="mono">{s.value}</span>
              </span>
              <span>
                used <span className="mono">{s.uses}</span> {s.uses === 1 ? "time" : "times"}
              </span>
            </li>
          ))}
        </ol>
        <h2 className="label" style={{ margin: "0 0 0.75rem" }}>
          Weights
        </h2>
        <ol style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "0.75rem" }}>
          {weights.map((w) => (
            <li key={w.name} data-element={`essence.sizes.weight.${w.name}`} style={{ fontSize: "1.25rem", display: "flex", gap: "1rem", flexWrap: "wrap" }}>
              <span className="mono">{w.name}</span>
              <span>
                used <span className="mono">{w.uses}</span> {w.uses === 1 ? "time" : "times"}
              </span>
            </li>
          ))}
        </ol>
      </section>
      <p style={{ margin: "2.5rem 0 0" }}>
        <Link href="/essence/ink" data-element="essence.sizes.back">
          Back to ink and sizes
        </Link>
      </p>
    </main>
  );
}
