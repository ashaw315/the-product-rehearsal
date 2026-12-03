import Link from "next/link";
import ChoiceVote from "@/app/components/ChoiceVote";
import { RESTATEMENTS, wordChanges } from "@/app/components/brand-eras";
import { readTally } from "@/app/components/read-tally";

export const dynamic = "force-dynamic";

// Each era compared with the one before it: the words added and removed.
const CHANGES = RESTATEMENTS.slice(1).map((to, i) => ({
  from: RESTATEMENTS[i],
  to,
  ...wordChanges(RESTATEMENTS[i].statement, to.statement),
}));

// The Brand eras, oldest first, and the day-one question: is this still the
// product it was on its first day? The counts are read on each server render.
export default async function BrandEras() {
  const vote = await readTally("day-one-answers");

  return (
    <main className="pad" data-element="brand.eras.page" style={{ padding: "4rem 1rem", textAlign: "left" }}>
      <h1 className="heading" data-element="brand.eras.heading" style={{ margin: "0 0 2.5rem" }}>
        Brand eras
      </h1>
      <ol data-element="brand.eras.list" style={{ listStyle: "none", margin: 0, padding: 0 }}>
        {RESTATEMENTS.map((r, i) => (
          <li
            key={r.name}
            data-element={`brand.eras.${r.name.toLowerCase().replace(/\s+/g, "-")}`}
            style={{ padding: "1.25rem 0", borderBottom: "1px solid var(--era-ink)" }}
          >
            <p className="label" style={{ margin: "0 0 0.5rem", color: "var(--era-ink)" }}>
              {i + 1}. {r.name}
            </p>
            <p style={{ margin: 0, fontFamily: "var(--era-face)", color: "var(--era-ink)" }}>{r.statement}</p>
          </li>
        ))}
      </ol>
      <section data-element="brand.eras.changes" style={{ maxWidth: "36rem", margin: "3rem 0 0" }}>
        <h2 className="label" style={{ margin: "0 0 1rem", color: "var(--era-ink)" }}>
          What changed between eras
        </h2>
        {CHANGES.map((c) => (
          <div
            key={c.to.name}
            data-element={`brand.eras.changes.${c.to.name.toLowerCase().replace(/\s+/g, "-")}`}
            style={{ padding: "1rem 0", borderBottom: "1px solid var(--era-ink)" }}
          >
            <p className="label" style={{ margin: "0 0 0.5rem", color: "var(--era-ink)" }}>
              {c.from.name} to {c.to.name}
            </p>
            <p style={{ margin: "0 0 0.25rem" }}>
              Added:{" "}
              {c.added.map((w) => (
                <span key={`+${w}`} style={{ color: "var(--era-accent)", marginRight: "0.5rem" }}>
                  {w}
                </span>
              ))}
            </p>
            <p style={{ margin: 0 }}>
              Removed:{" "}
              {c.removed.map((w) => (
                <span key={`-${w}`} style={{ color: "var(--era-ink)", textDecoration: "line-through", marginRight: "0.5rem" }}>
                  {w}
                </span>
              ))}
            </p>
          </div>
        ))}
      </section>
      <p data-element="brand.eras.weight-link" style={{ margin: "2rem 0 0" }}>
        <Link href="/brand/weight">Brand weight</Link>
      </p>
      <section data-element="brand.eras.day-one" style={{ margin: "3rem 0 0" }}>
        <p className="prose" style={{ margin: "0 0 1rem" }}>
          Is this still the product it was on its first day?
        </p>
        <ChoiceVote
          element="brand.eras.day-one.vote"
          collection="day-one-answers"
          options={[
            { value: "yes", label: "Yes" },
            { value: "no", label: "No" },
          ]}
          initial={{ yes: vote.choices?.yes ?? 0, no: vote.choices?.no ?? 0 }}
        />
      </section>
    </main>
  );
}
