import { Scene } from "@/design";
import { getSprintCount } from "@/lib/product-metrics";
import { ChoicePicker } from "@/app/components/ChoicePicker";
import { colorTokens } from "@/app/brand/colors/tokens";

export const dynamic = "force-dynamic";

async function currentSprint(): Promise<number> {
  try {
    return await getSprintCount();
  } catch {
    return 0;
  }
}

// The shadow and block key: the brand rule, the approved colours as named
// swatches, and one question on whether the heading reads clearly.
export default async function BrandShadow() {
  const tokens = colorTokens(await currentSprint());

  return (
    <main className="pad">
      <Scene className="brand-shadow">
        <section data-element="brand.shadow" style={{ maxWidth: "44rem" }}>
          <h1 className="heading" style={{ margin: "0 0 1.5rem", textAlign: "left" }}>
            Shadow and block
          </h1>
          <p data-element="brand.shadow.rule" style={{ margin: "0 0 2.5rem", fontSize: "1.25rem", lineHeight: 1.4 }}>
            No heading carries a shadow, and no block is wider than one line of the heading.
          </p>
          <div data-element="brand.shadow.colors" style={{ display: "flex", flexWrap: "wrap", gap: "1.25rem", marginBottom: "2.5rem" }}>
            {tokens.map((t) => {
              const accent = t.name === "era-accent";
              return (
                <div key={t.name} data-swatch={t.name} data-value={t.value} style={{ display: "grid", gap: "0.4rem", justifyItems: "start" }}>
                  <span
                    aria-hidden="true"
                    style={{ display: "block", width: "4.5rem", height: "4.5rem", background: t.value, border: "1px solid var(--era-ink)", borderRadius: "8px" }}
                  />
                  <span style={{ color: accent ? "var(--era-accent)" : "var(--era-ink)" }}>{t.name}</span>
                </div>
              );
            })}
          </div>
          <h2 className="label" style={{ margin: "0 0 1rem" }}>
            Is the heading clear?
          </h2>
          <div data-element="brand.shadow.question">
            <ChoicePicker
              collection="brand-shadow-clear"
              options={[
                { value: "yes", label: "Yes" },
                { value: "no", label: "No" },
              ]}
              submitLabel="Answer"
            />
          </div>
        </section>
      </Scene>
    </main>
  );
}
