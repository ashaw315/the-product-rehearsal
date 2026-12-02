import { readTally } from "@/app/components/store-read";
import { faceOnly } from "@/app/components/craft";
import { BRAND_ERAS } from "./eras";
import { wordChanges } from "./compare";
import DayOneVote from "./DayOneVote";

export const dynamic = "force-dynamic";

// /brand/eras: the three Brand restatements, oldest first, and the day-one vote.
// The counts are read from the store on every render.
export default async function BrandEras() {
  const tally = await readTally("day-one-answers");
  const counts = { yes: tally.choices?.yes ?? 0, no: tally.choices?.no ?? 0 };

  return (
    <main className="pad">
      <section data-element="brand.eras" style={{ ...faceOnly, maxWidth: "64rem" }}>
        <h1 className="declarative" style={{ margin: "0 0 2rem" }}>
          The brand, oldest first
        </h1>
        <ol data-element="brand.eras.list" style={{ listStyle: "none", padding: 0, margin: "0 0 2.5rem", display: "grid", gap: "1.25rem" }}>
          {BRAND_ERAS.map((era, i) => (
            <li key={era.name} className="panel" data-element={`brand.eras.era.${i + 1}`}>
              <span className="label">Restatement {i + 1}</span>
              <h2 className="heading" style={{ margin: "0.4rem 0" }}>
                {era.name}
              </h2>
              {/* The Harbor Lantern line already fills the panel, so its breaks are balanced to end without a lone word. */}
              <p className="heading" style={{ margin: 0, fontWeight: "var(--era-weight)", textWrap: i === 1 ? "balance" : undefined }}>
                {era.statement}
              </p>
            </li>
          ))}
        </ol>
        <section data-element="brand.eras.changes" className="panel" style={{ margin: "0 0 2.5rem" }}>
          <h2 className="heading" style={{ margin: "0 0 1rem" }}>
            What changed between eras
          </h2>
          <ol style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "1rem" }}>
            {BRAND_ERAS.slice(1).map((era, i) => {
              const from = BRAND_ERAS[i];
              const { added, removed } = wordChanges(from.statement, era.statement);
              return (
                <li key={era.name} data-element={`brand.eras.change.${i + 1}`}>
                  <span className="label">
                    {from.name} to {era.name}
                  </span>
                  <p style={{ fontSize: "1.25rem", margin: "0.35rem 0 0" }}>
                    Added: <span style={{ color: "var(--era-accent)" }}>{added.length ? added.join(", ") : "none"}</span>
                  </p>
                  <p style={{ fontSize: "1.25rem", margin: "0.35rem 0 0" }}>
                    Removed: <span style={{ color: "var(--era-accent)" }}>{removed.length ? removed.join(", ") : "none"}</span>
                  </p>
                </li>
              );
            })}
          </ol>
        </section>
        <section data-element="brand.eras.day-one" className="panel">
          <h2 className="heading" style={{ margin: "0 0 1rem" }}>
            Is this still the product it was on its first day?
          </h2>
          <DayOneVote initial={counts} />
        </section>
      </section>
    </main>
  );
}
