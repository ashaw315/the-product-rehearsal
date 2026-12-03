import Link from "next/link";
import { Scene } from "@/design";
import { PressChoices } from "@/app/components/PressChoices";

// The three size steps of the homepage, in order, and the rule that the
// foundation card is no larger than the heading. The question is counted in
// size-step-check, which holds only yes and no.
const STEPS = [
  { key: "heading", label: "Heading", note: "The line at the top of the page" },
  { key: "box", label: "Box", note: "The scaffold box beneath it" },
  { key: "card", label: "Foundation card", note: "The card, no larger than the heading" },
];

export default function SizeSteps() {
  return (
    <main className="pad">
      <Scene className="size-steps">
        <section data-element="essence.sizes.steps" style={{ maxWidth: "40rem" }}>
          <h1 className="heading" style={{ margin: "0 0 2rem", textAlign: "left" }}>
            Size steps
          </h1>
          <ol style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {STEPS.map((s, i) => (
              <li
                key={s.key}
                data-element={`essence.sizes.steps.${s.key}`}
                style={{
                  display: "grid",
                  gridTemplateColumns: "2.5rem 10rem 1fr",
                  gap: "0.75rem",
                  alignItems: "baseline",
                  padding: "1rem 0",
                  borderTop: "1px solid var(--era-ink)",
                  borderBottom: i === STEPS.length - 1 ? "1px solid var(--era-ink)" : "none",
                  color: s.key === "card" ? "var(--era-ink)" : undefined,
                  background: s.key === "card" ? "var(--era-second)" : undefined,
                }}
              >
                <span aria-hidden="true" style={{ color: "var(--era-accent)" }}>
                  {i + 1}
                </span>
                <span>{s.label}</span>
                <span>{s.note}</span>
              </li>
            ))}
          </ol>
          <p data-element="essence.sizes.steps.rule" style={{ margin: "2rem 0 2.5rem" }}>
            The foundation card is no larger than the heading.
          </p>
          <h2 className="label" style={{ margin: "0 0 1rem" }}>
            Is the card the right size?
          </h2>
          <div data-element="essence.sizes.steps.question">
            <PressChoices
              collection="size-step-check"
              options={[
                { value: "yes", label: "Yes" },
                { value: "no", label: "No" },
              ]}
            />
          </div>
          <p style={{ margin: "2.5rem 0 0" }}>
            <Link href="/essence/sizes" style={{ color: "var(--era-accent)" }}>
              Back to type and weight
            </Link>
          </p>
        </section>
      </Scene>
    </main>
  );
}
