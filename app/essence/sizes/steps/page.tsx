import Link from "next/link";
import { Choose } from "../../../components/Choose";
import { readTally } from "../../../components/store-read";

export const dynamic = "force-dynamic";

// The three size steps on the homepage, in page order.
const STEPS = [
  { key: "heading", label: "Heading", size: "the page heading" },
  { key: "box", label: "Box", size: "the plain reading" },
  { key: "card", label: "Card", size: "the foundation card" },
];

// PM-8-26: the three size steps, the rule that the foundation card is no larger
// than the heading, and the check whether the card is the right size.
export default async function SizeSteps() {
  const counts = await readTally("size-step-check");
  return (
    <main className="pad" data-element="essence.sizes.steps.page">
      <section data-element="essence.sizes.steps" style={{ display: "grid", gap: "1.25rem", maxWidth: "40rem" }}>
        <h1 className="heading" style={{ margin: 0 }}>
          Size steps
        </h1>
        <ol style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "0.75rem" }}>
          {STEPS.map((s, i) => (
            <li key={s.key} data-step={s.key}>
              {i + 1}. {s.label}: {s.size}
            </li>
          ))}
        </ol>
        <p style={{ margin: 0 }}>The foundation card is no larger than the heading.</p>
      </section>
      <section data-element="essence.sizes.steps.check" style={{ display: "grid", gap: "1.5rem", maxWidth: "40rem", marginTop: "3rem" }}>
        <h2 className="heading" style={{ margin: 0, fontSize: "1.4rem" }}>
          Is the card the right size?
        </h2>
        <Choose
          collection="size-step-check"
          options={[
            { key: "yes", label: "Yes" },
            { key: "no", label: "No" },
          ]}
          initial={counts.choices}
        />
      </section>
      <p style={{ marginTop: "3rem" }}>
        <Link href="/essence/sizes">Back to the type and weight ledger</Link>
      </p>
    </main>
  );
}
