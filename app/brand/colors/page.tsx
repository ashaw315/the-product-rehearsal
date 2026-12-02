import { eraForSprint } from "@/design";
import { getSprintCount } from "@/lib/product-metrics";
import CopySwatch from "./CopySwatch";

export const dynamic = "force-dynamic";

async function currentSprint(): Promise<number> {
  try {
    return await getSprintCount();
  } catch {
    return 0;
  }
}

// The palette and the stripe key. Each value is read from the current era's
// palette, so the page names what the product actually uses.
export default async function BrandColors() {
  const era = eraForSprint(await currentSprint());
  const tokens = [
    { name: "Ground", token: "--era-ground", value: era.palette.ground, element: "brand.colors.ground" },
    { name: "Ink", token: "--era-ink", value: era.palette.ink, element: "brand.colors.ink" },
    { name: "Accent", token: "--era-accent", value: era.palette.accent, element: "brand.colors.accent" },
    { name: "Second", token: "--era-second", value: era.palette.second, element: "brand.colors.second" },
  ];

  return (
    <main className="pad" data-element="brand.colors.page" style={{ maxWidth: "60rem" }}>
      <h1 className="heading" data-element="brand.colors.title" style={{ margin: "0 0 2rem" }}>
        Colour and stripes
      </h1>
      <div data-element="brand.colors.swatches" style={{ display: "flex", gap: "1.5rem", alignItems: "flex-start" }}>
        {tokens.map((t) => (
          <CopySwatch key={t.token} name={t.name} value={t.value} token={t.token} element={t.element} />
        ))}
      </div>
      <dl data-element="brand.colors.stripes" className="rule-top" style={{ margin: "3rem 0 0", paddingTop: "2rem" }}>
        <dt className="label" style={{ margin: "0 0 0.75rem" }}>
          Stripes
        </dt>
        <dd style={{ margin: "0 0 1rem" }}>
          <div
            aria-hidden="true"
            style={{
              height: "3rem",
              border: "var(--rule)",
              background:
                "repeating-linear-gradient(-45deg, var(--era-ground) 0 10px, var(--era-second) 10px 20px)",
            }}
          />
        </dd>
        <dd style={{ margin: 0 }}>
          Diagonal bands at 45 degrees: ten pixels of ground, then ten of second, repeated. They mark the work a later
          sprint has superseded.
        </dd>
      </dl>
    </main>
  );
}
