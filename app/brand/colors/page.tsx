import Link from "next/link";
import { eraForSprint, eraVars } from "@/design";
import { getSprintCount } from "@/lib/product-metrics";
import { COLOR_USE } from "../../components/color-use";
import { Press } from "../../components/Press";
import { Swatch } from "../../components/Swatch";
import { readMetric } from "../../components/metric-read";
import { readTally } from "../../components/store-read";

export const dynamic = "force-dynamic";

// The palette tokens the product reads, by name, as the current era sets them.
const TOKENS = ["--era-ground", "--era-ink", "--era-accent", "--era-second", "--era-fill"];

// PM-8-9: every palette token with its name and value, and the stripe as a key.
export default async function BrandColors() {
  const era = eraForSprint(await readMetric(() => getSprintCount()));
  const vars = eraVars(era);
  const weights = [...COLOR_USE].sort((a, b) => b.uses - a.uses);
  const heaviest = Math.max(1, ...weights.map((c) => c.uses));
  const sized = await readTally("color-key-sizes");
  return (
    <main className="pad" data-element="brand.colors.page">
      <section data-element="brand.colors.palette" style={{ display: "grid", gap: "1.5rem", maxWidth: "40rem" }}>
        <h1 className="heading" style={{ margin: 0 }}>
          Colour key
        </h1>
        <div style={{ display: "grid", gap: "1.25rem" }}>
          {TOKENS.map((token) => (
            <div key={token} data-element={`brand.colors.swatch${token.replace("--era", "")}`}>
              <Swatch name={token} value={vars[token]} label="Copy" />
            </div>
          ))}
        </div>
      </section>
      <section data-element="brand.colors.stripe" style={{ display: "grid", gap: "1rem", maxWidth: "40rem", marginTop: "3rem" }}>
        <h2 className="heading" style={{ margin: 0, fontSize: "1.4rem" }}>
          Stripe
        </h2>
        <div
          aria-hidden="true"
          style={{
            height: "2.5rem",
            background: `repeating-linear-gradient(-45deg, ${vars["--era-ground"]} 0 10px, ${vars["--era-second"]} 10px 20px)`,
            border: "1px solid var(--era-ink)",
          }}
        />
        <p style={{ margin: 0 }}>
          The stripe runs at 45 degrees, in bands of ten pixels of ground and ten of the second colour, and it marks what has been deprecated.
        </p>
        <p style={{ margin: 0 }}>
          <Link href="/brand/colors/check">Check the stripes</Link>
        </p>
      </section>
      <section data-element="brand.colors.weight" style={{ display: "grid", gap: "1.25rem", maxWidth: "40rem", marginTop: "3rem" }}>
        <h2 className="heading" style={{ margin: 0, fontSize: "1.4rem" }}>
          Weight of color
        </h2>
        <ol style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "0.9rem" }}>
          {weights.map((c) => (
            <li key={c.name} data-element={`brand.colors.weight.${c.name.toLowerCase()}`} data-uses={c.uses}>
              <span style={{ display: "block" }}>{c.name}</span>
              <span
                style={{
                  display: "block",
                  height: "0.75rem",
                  background: vars[c.token],
                  width: `${((c.uses / heaviest) * 100).toFixed(1)}%`,
                }}
              />
            </li>
          ))}
        </ol>
        <div>
          <Press collection="color-key-sizes" label="Size the key" initial={sized.total} />
        </div>
      </section>
    </main>
  );
}
