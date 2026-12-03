import { tally } from "@/lib/store";
import { Frame } from "@/app/components/Frame";
import { ChoicePress } from "@/app/components/Press";
import { rule } from "@/app/components/styles";

export const dynamic = "force-dynamic";

// The approved colors, as the brand names them, shown as swatches in the era's
// own values.
const APPROVED = [
  { name: "accent", cssVar: "--era-accent" },
  { name: "ink", cssVar: "--era-ink" },
  { name: "ground", cssVar: "--era-ground" },
  { name: "second", cssVar: "--era-second" },
];

// /brand/shadow: the rule for shadows and blocks, the approved colors, and one
// question on whether the heading is clear. Each answer is one count.
export default async function BrandShadow() {
  const initial = await tally("brand-shadow-clear").then((t) => t.choices ?? {}).catch(() => ({}));
  return (
    <Frame element="brand.shadow.page">
      <p className="prose" data-element="brand.shadow.rule" style={{ margin: "0 0 2rem", maxWidth: "40rem" }}>
        The rule: no heading carries a shadow, and no block is wider than one line of the heading.
      </p>
      <ul data-element="brand.shadow.swatches" style={{ listStyle: "none", padding: 0, margin: "0 0 3rem", display: "flex", gap: "1.25rem", flexWrap: "wrap" }}>
        {APPROVED.map((c) => (
          <li key={c.name} data-element="brand.shadow.swatch" style={{ width: "7rem" }}>
            <div style={{ height: "4.5rem", borderRadius: "8px", background: `var(${c.cssVar})`, border: rule }} />
            <p className="label" style={{ margin: "0.4rem 0 0", color: "var(--era-ink)" }}>
              {c.name}
            </p>
          </li>
        ))}
      </ul>
      <ChoicePress
        element="brand.shadow.question"
        collection="brand-shadow-clear"
        question="Is the heading clear?"
        options={[
          { key: "yes", label: "Yes" },
          { key: "no", label: "No" },
        ]}
        initial={initial}
      />
    </Frame>
  );
}
