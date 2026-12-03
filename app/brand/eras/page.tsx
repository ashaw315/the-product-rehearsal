import { tally } from "@/lib/store";
import { Frame } from "@/app/components/Frame";
import { ChoicePress } from "@/app/components/Press";
import { rule } from "@/app/components/styles";
import { RESTATEMENTS } from "./restatements";

export const dynamic = "force-dynamic";

// /brand/eras: the three Brand restatements, oldest first, and the day-one vote:
// is this still the product it was on its first day? Each press is one count.
export default async function BrandEras() {
  const initial = await tally("day-one-answers").then((t) => t.choices ?? {}).catch(() => ({}));
  return (
    <Frame element="brand.eras.page">
      <h1 className="heading" style={{ margin: "0 0 2rem", color: "var(--era-ink)" }}>
        The brand, oldest first
      </h1>
      <ol data-element="brand.eras.list" style={{ listStyle: "none", padding: 0, margin: "0 0 3rem", borderBottom: rule }}>
        {RESTATEMENTS.map((r) => (
          <li key={r.name} data-element="brand.eras.item" style={{ borderTop: rule, padding: "1rem 0" }}>
            <p className="prose" style={{ margin: 0 }}>
              {r.statement}
            </p>
          </li>
        ))}
      </ol>
      <ChoicePress
        element="brand.eras.vote"
        collection="day-one-answers"
        question="Is this still the product it was on its first day?"
        options={[
          { key: "yes", label: "Yes" },
          { key: "no", label: "No" },
        ]}
        initial={initial}
      />
    </Frame>
  );
}
