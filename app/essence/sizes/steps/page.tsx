import { tally } from "@/lib/store";
import { Frame } from "@/app/components/Frame";
import { ChoicePress } from "@/app/components/Press";
import { rule } from "@/app/components/styles";

export const dynamic = "force-dynamic";

// The three size steps on the homepage, in order: the heading, the box and the
// foundation card. Each row is set at its own step, so they read as a scale.
const STEPS = [
  { key: "heading", label: "Heading", size: "clamp(1.4rem, 3vw, 2.25rem)" },
  { key: "box", label: "Box", size: "1.05rem" },
  { key: "card", label: "Foundation card", size: "1.25rem" },
];

// /essence/sizes/steps: the foundation card is no larger than the heading. The
// question asks whether the card is the right size; each answer is one count.
export default async function EssenceSizeSteps() {
  const initial = await tally("size-step-check").then((t) => t.choices ?? {}).catch(() => ({}));
  return (
    <Frame element="essence.sizes.steps.page">
      <ol data-element="essence.sizes.steps.rows" style={{ listStyle: "none", padding: 0, margin: "0 0 1.5rem", borderTop: rule }}>
        {STEPS.map((s, i) => (
          <li
            key={s.key}
            data-element="essence.sizes.steps.row"
            style={{ borderBottom: rule, padding: "0.75rem 0", display: "flex", gap: "1rem", alignItems: "baseline", color: "var(--era-ink)" }}
          >
            <span className="mono" style={{ color: s.key === "card" ? "var(--era-accent)" : "var(--era-ink)" }}>
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="label" style={{ color: s.key === "card" ? "var(--era-accent)" : "var(--era-ink)" }}>
              {s.label}
            </span>
            <span style={{ fontSize: s.size, lineHeight: 1.2 }}>Sample text at the {s.label.toLowerCase()} step</span>
          </li>
        ))}
      </ol>
      <p className="prose" data-element="essence.sizes.steps.rule" style={{ margin: "0 0 2rem" }}>
        The rule: the foundation card is no larger than the heading.
      </p>
      <ChoicePress
        element="essence.sizes.steps.question"
        collection="size-step-check"
        question="Is the card the right size?"
        options={[
          { key: "yes", label: "Yes" },
          { key: "no", label: "No" },
        ]}
        initial={initial}
      />
    </Frame>
  );
}
