import Link from "next/link";
import { Scene } from "@/design";
import { getSprintCount } from "@/lib/product-metrics";
import { CopySwatch } from "@/app/components/CopySwatch";
import { colorTokens, colorWeights } from "./tokens";

export const dynamic = "force-dynamic";

async function currentSprint(): Promise<number> {
  try {
    return await getSprintCount();
  } catch {
    return 0;
  }
}

// The colour and stripe key. Every swatch shows its name and value; the copy
// button is the main action.
export default async function BrandColors() {
  const tokens = colorTokens(await currentSprint());
  const weights = colorWeights(tokens);

  return (
    <main className="pad">
      <Scene className="brand-colors">
        <section data-element="brand.colors" style={{ maxWidth: "52rem" }}>
          <h1 className="heading" style={{ margin: "0 0 2rem", textAlign: "left" }}>
            Colour and stripe key
          </h1>
          <div data-element="brand.colors.palette" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(9rem, 1fr))", gap: "2rem" }}>
            {tokens.map((t) => (
              <CopySwatch key={t.name} name={t.name} value={t.value} />
            ))}
          </div>
          <section data-element="brand.colors.stripe" style={{ margin: "3rem 0 0", borderTop: "1px solid var(--era-ink)", paddingTop: "1.5rem" }}>
            <h2 className="label" style={{ margin: "0 0 1rem" }}>
              Stripe
            </h2>
            <div
              aria-hidden="true"
              style={{
                height: "1.5rem",
                width: "100%",
                maxWidth: "24rem",
                background: "repeating-linear-gradient(-45deg, var(--era-ground) 0 10px, var(--era-second) 10px 20px)",
                border: "1px solid var(--era-ink)",
                borderRadius: "8px",
              }}
            />
            <p style={{ margin: "1rem 0 0", maxWidth: "36rem" }}>
              Diagonal bands of the ground and the second tone, ten pixels each, running at minus forty-five degrees. The stripe marks
              what an update has replaced.
            </p>
          </section>
          <section id="weight-of-color" data-element="brand.colors.weight" style={{ margin: "3rem 0 0", borderTop: "1px solid var(--era-ink)", paddingTop: "1.5rem" }}>
            <h2 className="label" style={{ margin: "0 0 1rem" }}>
              Weight of color
            </h2>
            <ol style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "0.75rem" }}>
              {weights.map((w, i) => {
                const max = weights[0]?.count || 1;
                const width = Math.round((w.count / max) * 10000) / 100;
                return (
                  <li key={w.key} data-swatch-weight={w.key} data-width={width} style={{ display: "grid", gridTemplateColumns: "2.5rem 10rem 1fr", gap: "0.75rem", alignItems: "center" }}>
                    <span aria-hidden="true" style={{ color: "var(--era-accent)" }}>
                      {i + 1}
                    </span>
                    <span>{w.label}</span>
                    <span style={{ display: "block", height: "0.75rem", background: "var(--era-second)" }}>
                      <span style={{ display: "block", height: "100%", width: `${width}%`, background: w.value || "var(--era-accent)" }} />
                    </span>
                  </li>
                );
              })}
            </ol>
            <p style={{ margin: "1.25rem 0 0" }}>
              <a href="#weight-of-color" data-action="main" style={{ color: "var(--era-accent)" }}>
                Size the key
              </a>
            </p>
          </section>
          <p style={{ margin: "3rem 0 0" }}>
            <Link href="/brand/colors/check" data-element="brand.colors.check-link" style={{ color: "var(--era-accent)" }}>
              Match the stripes
            </Link>
          </p>
        </section>
      </Scene>
    </main>
  );
}
