import Link from "next/link";
import { eraForSprint } from "@/design";
import { getSprintCount } from "@/lib/product-metrics";
import CopyValue from "@/app/components/CopyValue";
import ColorWeight from "@/app/components/ColorWeight";

export const dynamic = "force-dynamic";

async function currentSprint(): Promise<number> {
  try {
    return await getSprintCount();
  } catch {
    return 0;
  }
}

// The colour key: each palette token of the current era with its name and value,
// and the stripe used for deprecated work with a plain description of its rhythm.
export default async function BrandColors() {
  const { palette } = eraForSprint(await currentSprint());
  const tokens: [string, string][] = [
    ["ground", palette.ground],
    ["ink", palette.ink],
    ["accent", palette.accent],
    ["second", palette.second],
  ];

  return (
    <main className="pad" data-element="brand.colors.page" style={{ padding: "4rem 1rem", textAlign: "left" }}>
      <h1 className="heading" data-element="brand.colors.heading" style={{ margin: "0 0 2.5rem" }}>
        Colour key
      </h1>
      <div
        data-element="brand.colors.columns"
        style={{ display: "grid", gridTemplateColumns: "minmax(0, 36rem) minmax(0, 1fr)", gap: "3rem", alignItems: "start" }}
      >
      <div data-element="brand.colors.key-column">
      <ul data-element="brand.colors.list"style={{ listStyle: "none", margin: 0, padding: 0, maxWidth: "36rem" }}>
        {tokens.map(([name, value]) => (
          <li
            key={name}
            data-element={`brand.colors.${name}`}
            style={{
              display: "grid",
              gridTemplateColumns: "4rem 1fr auto",
              gap: "1rem",
              alignItems: "center",
              padding: "1rem 0",
              borderBottom: "1px solid var(--era-ink)",
            }}
          >
            <span style={{ width: "4rem", height: "4rem", borderRadius: "8px", background: value, border: "1px solid var(--era-ink)" }} />
            <p style={{ margin: 0, fontFamily: "var(--era-face)", color: "var(--era-ink)" }}>
              <span className="label">{name}</span>
              <br />
              {value}
            </p>
            <CopyValue element={`brand.colors.${name}.copy`} label="Copy" value={value} />
          </li>
        ))}
      </ul>
      <p data-element="brand.colors.check-link" style={{ margin: "2rem 0 0" }}>
        <Link href="/brand/colors/check">Match a stripe</Link>
      </p>
      <section data-element="brand.colors.stripes" style={{ margin: "3rem 0 0", maxWidth: "36rem" }}>
        <p className="label" style={{ margin: "0 0 0.75rem", color: "var(--era-ink)" }}>
          Stripe key
        </p>
        <div
          data-element="brand.colors.stripe-swatch"
          style={{
            height: "1.5rem",
            background: `repeating-linear-gradient(-45deg, ${palette.ground} 0 10px, ${palette.second} 10px 20px)`,
            border: "1px solid var(--era-ink)",
          }}
        />
        <p className="prose" style={{ margin: "0.75rem 0 0" }}>
          Stripe: ground and second bands, 10 pixels each, at 45 degrees. It marks deprecated work.
        </p>
      </section>
      </div>
      <div data-element="brand.colors.weight-column">
        <ColorWeight palette={palette} />
      </div>
      </div>
    </main>
  );
}
