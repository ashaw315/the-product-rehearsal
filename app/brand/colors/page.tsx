import Link from "next/link";
import { getSprintCount } from "@/lib/product-metrics";
import { eraForSprint, eraVars } from "@/design";
import { faceOnly } from "@/app/components/craft";
import ColorSwatch from "./ColorSwatch";
import { STRIPES } from "./stripes";

export const dynamic = "force-dynamic";

// The palette tokens the product draws with. Each is an era variable.
const TOKENS = ["--era-ground", "--era-ink", "--era-accent", "--era-second", "--era-fill"];

async function currentSprint(): Promise<number> {
  try {
    return await getSprintCount();
  } catch {
    return 0;
  }
}

// /brand/colors: the palette and the stripes, as a key the visitor can copy from.
export default async function Colors() {
  const era = eraForSprint(await currentSprint());
  const vars = eraVars(era);

  return (
    <main className="pad">
      <section data-element="brand.colors" style={{ ...faceOnly, maxWidth: "64rem" }}>
        <h1 className="declarative" style={{ margin: "0 0 1.5rem" }}>
          Colour and stripe key
        </h1>
        {/* Wrapping row: a short last row grows to fill the width, so no slot is left empty. */}
        <div data-element="brand.colors.swatches" style={{ display: "flex", flexWrap: "wrap", gap: "1rem", marginBottom: "2.5rem" }}>
          {TOKENS.map((token) => (
            <div key={token} data-element={`brand.colors.swatch.${token.replace("--era-", "")}`} style={{ flex: "1 1 18rem" }}>
              <ColorSwatch name={token.replace("--era-", "")} value={vars[token]} cssVar={`var(${token})`} />
            </div>
          ))}
        </div>
        <section data-element="brand.colors.stripes" className="panel">
          <h2 className="heading" style={{ margin: "0 0 1rem" }}>
            Stripes
          </h2>
          <ol style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "1.25rem" }}>
            {STRIPES.map((s) => (
              <li key={s.key} data-element={`brand.colors.stripe.${s.key}`} style={{ display: "grid", gap: "0.5rem" }}>
                <span style={{ display: "block", height: "3.5rem", ...s.style }} aria-hidden="true" />
                <span style={{ fontSize: "1.25rem" }}>
                  {s.name}: {s.meaning}
                </span>
                <span>{s.rhythm}</span>
              </li>
            ))}
          </ol>
        </section>
      </section>
      <p style={{ margin: "2.5rem 0 0" }}>
        <Link href="/brand/colors/check" data-element="brand.colors.check-link">
          Check your reading of the key
        </Link>
      </p>
    </main>
  );
}
