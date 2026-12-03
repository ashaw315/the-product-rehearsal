import { eraForSprint } from "@/design";
import { getSprintCount } from "@/lib/product-metrics";
import ChoiceForm from "@/app/components/ChoiceForm";

export const dynamic = "force-dynamic";

async function currentSprint(): Promise<number> {
  try {
    return await getSprintCount();
  } catch {
    return 0;
  }
}

// The stripe check: each stripe of the current palette is shown beside its
// meaning, and the visitor chooses the stripe that is the ground of the page.
// Counts per stripe go to the stripe-checks collection; nothing else is kept.
export default async function ColorCheck() {
  const { palette } = eraForSprint(await currentSprint());
  const pairs = [
    { value: "ground", label: "Ground stripe", meaning: "The page", color: palette.ground },
    { value: "second", label: "Second stripe", meaning: "The panels", color: palette.second },
    { value: "accent", label: "Accent stripe", meaning: "The main action", color: palette.accent },
    { value: "ink", label: "Ink stripe", meaning: "The text", color: palette.ink },
  ];

  return (
    <main className="pad" data-element="brand.colors.check.page" style={{ padding: "4rem 1rem", textAlign: "left" }}>
      <h1 className="heading" data-element="brand.colors.check.heading" style={{ margin: "0 0 2.5rem" }}>
        Match a stripe
      </h1>
      <div
        data-element="brand.colors.check.pairs"
        style={{
          display: "grid",
          gridTemplateColumns: "auto 1fr",
          gap: "2rem 2.5rem",
          alignItems: "center",
          maxWidth: "32rem",
          margin: "0 0 3rem",
          transform: "rotate(-0.6deg)",
          transformOrigin: "left top",
        }}
      >
        {pairs.map((p) => (
          <div key={p.value} style={{ display: "contents" }} data-element={`brand.colors.check.${p.value}`}>
            <span style={{ width: "3rem", height: "3rem", borderRadius: "8px", background: p.color, border: "1px solid var(--era-ink)" }} />
            <p style={{ margin: 0, color: "var(--era-ink)" }}>{p.meaning}</p>
          </div>
        ))}
      </div>
      <div style={{ maxWidth: "28rem" }}>
        <p className="prose" style={{ margin: "0 0 1.5rem" }}>
          Which stripe is the ground of the page?
        </p>
        <ChoiceForm
          element="brand.colors.check.form"
          collection="stripe-checks"
          submitLabel="Choose a stripe"
          options={pairs.map((p) => ({ value: p.value, label: p.label }))}
        />
      </div>
    </main>
  );
}
