import Link from "next/link";
import { tally } from "@/lib/store";
import { Frame } from "@/app/components/Frame";
import { ChoicePress } from "@/app/components/Press";
import { rule } from "@/app/components/styles";
import { RESTATEMENTS, wordChanges } from "./restatements";

// Every era the brand has kept, oldest first. The recorded day-one answer for
// each is null until the record holds one.
const KEPT_ERAS: { name: string; answer: "yes" | "no" | null }[] = [
  { name: "Atlas Keel", answer: null },
  { name: "Harbor Lantern", answer: null },
  { name: "Ember Compass", answer: null },
  { name: "Cedar Meridian", answer: null },
  { name: "Juniper Beacon", answer: null },
  { name: "Slate Varden", answer: null },
];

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
      <section data-element="brand.eras.kept" style={{ margin: "0 0 3rem" }}>
        <h2 className="heading" style={{ margin: "0 0 1rem", color: "var(--era-ink)", fontSize: "clamp(1.3rem, 2.5vw, 1.8rem)" }}>
          Eras kept on the page
        </h2>
        <ol style={{ listStyle: "none", padding: "0.25rem 0", margin: 0, background: "var(--era-second)", borderTop: rule }}>
          {KEPT_ERAS.map((e, i) => (
            <li
              key={e.name}
              data-element="brand.eras.kept.row"
              style={{ display: "flex", gap: "1rem", alignItems: "baseline", padding: "0.6rem 0.75rem", borderBottom: rule, color: "var(--era-ink)" }}
            >
              <span className="mono" style={{ color: "var(--era-accent)" }}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <span style={{ flex: 1, fontSize: "1.1rem" }}>{e.name}</span>
              <span className="mono">{e.answer ?? "Not yet recorded"}</span>
            </li>
          ))}
        </ol>
      </section>
      <section data-element="brand.eras.changes" style={{ margin: "0 0 3rem" }}>
        <h2 className="heading" style={{ margin: "0 0 1rem", color: "var(--era-ink)", fontSize: "clamp(1.3rem, 2.5vw, 1.8rem)" }}>
          What changed between eras
        </h2>
        <table style={{ width: "100%", borderCollapse: "collapse", borderTop: rule }}>
          <thead>
            <tr>
              <th scope="col" className="label" style={{ textAlign: "left", padding: "0.5rem 0.75rem 0.5rem 0" }}>
                Added
              </th>
              <th scope="col" className="label" style={{ textAlign: "left", padding: "0.5rem 0" }}>
                Removed
              </th>
            </tr>
          </thead>
          {RESTATEMENTS.slice(1).map((later, i) => {
            const earlier = RESTATEMENTS[i];
            const { added, removed } = wordChanges(earlier.statement, later.statement);
            return (
              <tbody key={later.name} data-element="brand.eras.changes.pair" style={{ borderBottom: rule }}>
                <tr>
                  <th scope="rowgroup" colSpan={2} style={{ textAlign: "left", padding: "0.75rem 0 0.25rem", color: "var(--era-ink)", fontWeight: "inherit" }}>
                    {earlier.name} to {later.name}
                  </th>
                </tr>
                <tr style={{ background: "var(--era-second)" }}>
                  <td data-element="brand.eras.changes.added" style={{ padding: "0.5rem 0.75rem 0.5rem 0", color: "var(--era-accent)", verticalAlign: "top" }}>
                    {added.join(", ")}
                  </td>
                  <td data-element="brand.eras.changes.removed" style={{ padding: "0.5rem 0", color: "var(--era-ink)", verticalAlign: "top" }}>
                    {removed.join(", ")}
                  </td>
                </tr>
              </tbody>
            );
          })}
        </table>
      </section>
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
      <p style={{ marginTop: "2rem" }}>
        <Link href="/brand/weight" data-element="brand.eras.weight-link" style={{ color: "var(--era-accent)" }}>
          See the brand by sprints held
        </Link>
      </p>
    </Frame>
  );
}
