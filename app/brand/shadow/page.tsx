import Link from "next/link";
import { eraForSprint, eraVars } from "@/design";
import { getSprintCount } from "@/lib/product-metrics";
import { Choose } from "../../components/Choose";
import { Swatch } from "../../components/Swatch";
import { readMetric } from "../../components/metric-read";
import { readTally } from "../../components/store-read";

export const dynamic = "force-dynamic";

// The approved colours, named as they appear on the colour key.
const APPROVED = [
  { name: "Ink", token: "--era-ink" },
  { name: "Accent", token: "--era-accent" },
  { name: "Ground", token: "--era-ground" },
  { name: "Second", token: "--era-second" },
];

// PM-8-22: the brand rule for shadows and blocks, the approved colours as named
// swatches, and the question whether the heading is clear.
export default async function BrandShadow() {
  const era = eraForSprint(await readMetric(() => getSprintCount()));
  const vars = eraVars(era);
  const clear = await readTally("brand-shadow-clear");
  return (
    <main className="pad" data-element="brand.shadow.page">
      <section data-element="brand.shadow.rule" style={{ display: "grid", gap: "1rem", maxWidth: "40rem" }}>
        <h1 className="heading" style={{ margin: 0 }}>
          Shadow and block
        </h1>
        <p style={{ margin: 0 }}>No heading carries a shadow, and no block is wider than one line of the heading.</p>
      </section>
      <section data-element="brand.shadow.colors" style={{ display: "grid", gap: "1.25rem", maxWidth: "40rem", marginTop: "2.5rem" }}>
        {APPROVED.map((c) => (
          <div key={c.name} data-element={`brand.shadow.swatch.${c.name.toLowerCase()}`}>
            <Swatch name={c.name} value={vars[c.token]} />
          </div>
        ))}
      </section>
      <section data-element="brand.shadow.clear" style={{ display: "grid", gap: "1.5rem", maxWidth: "40rem", marginTop: "3rem" }}>
        <h2 className="heading" style={{ margin: 0, fontSize: "1.4rem" }}>
          Is the heading clear?
        </h2>
        <Choose
          collection="brand-shadow-clear"
          options={[
            { key: "yes", label: "Yes" },
            { key: "no", label: "No" },
          ]}
          initial={clear.choices}
        />
      </section>
      <p style={{ marginTop: "3rem" }}>
        <Link href="/brand/order">Back to the reading order</Link>
      </p>
    </main>
  );
}
