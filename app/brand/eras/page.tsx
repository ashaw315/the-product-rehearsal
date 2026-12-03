import Link from "next/link";
import { Choose } from "../../components/Choose";
import { readTally } from "../../components/store-read";
import { BRAND_ERAS, DAY_ONE_RECORD, ERA_NAMES, diffWords } from "../../components/eras";

export const dynamic = "force-dynamic";

// PM-8-6: the three restatements oldest first, and the one main question, asked
// as a yes or no. Each press counts once in day-one-answers.
export default async function BrandEras() {
  const counts = await readTally("day-one-answers");
  return (
    <main className="pad" data-element="brand.eras.page">
      <section data-element="brand.eras.list" style={{ display: "grid", gap: "2rem", maxWidth: "48rem" }}>
        <h1 className="heading" style={{ margin: 0 }}>
          Brand eras
        </h1>
        <p style={{ margin: 0 }}>
          <Link href="/brand/weight">Weight of the eras</Link>
        </p>
        <section data-element="brand.eras.count-link" style={{ display: "grid", gap: "0.5rem" }}>
          <p style={{ margin: 0 }}>
            <Link href="/brand/era-count">Sprints by era</Link>
          </p>
        </section>
        <ol style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "1.5rem" }}>
          {BRAND_ERAS.map((era) => (
            <li key={era.name} data-element={`brand.eras.${era.name.toLowerCase().replace(/\s+/g, "-")}`}>
              <p className="label" style={{ margin: "0 0 0.35rem" }}>
                {era.name}
              </p>
              <p style={{ margin: 0 }}>{era.statement}</p>
            </li>
          ))}
        </ol>
      </section>
      <section data-element="brand.eras.kept" style={{ display: "grid", gap: "1.5rem", maxWidth: "48rem", marginTop: "3rem" }}>
        <h2 className="heading" style={{ margin: 0, fontSize: "1.4rem" }}>
          Eras kept on the page
        </h2>
        <ol style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "1.5rem" }}>
          {ERA_NAMES.map((name) => (
            <li key={name} data-element={`brand.eras.kept.${name.toLowerCase().replace(/\s+/g, "-")}`}>
              <p className="label" style={{ margin: "0 0 0.35rem" }}>
                {name}
              </p>
              <p style={{ margin: 0 }}>Day-one answer: {DAY_ONE_RECORD[name]}</p>
            </li>
          ))}
        </ol>
      </section>
      <section data-element="brand.eras.changes" style={{ display: "grid", gap: "1.5rem", maxWidth: "48rem", marginTop: "3rem" }}>
        <h2 className="heading" style={{ margin: 0, fontSize: "1.4rem" }}>
          What changed between eras
        </h2>
        {BRAND_ERAS.slice(1).map((era, i) => {
          const before = BRAND_ERAS[i];
          const diff = diffWords(before.statement, era.statement);
          return (
            <dl
              key={era.name}
              data-element={`brand.eras.change.${i + 1}`}
              style={{ display: "grid", gridTemplateColumns: "max-content 1fr", gap: "0.5rem 2rem", margin: 0 }}
            >
              <dt style={{ gridColumn: "1 / -1" }}>
                {era.name} compared with {before.name}
              </dt>
              <dt className="label">Added</dt>
              <dd style={{ margin: 0 }}>{diff.added.join(", ") || "none"}</dd>
              <dt className="label">Removed</dt>
              <dd style={{ margin: 0 }}>{diff.removed.join(", ") || "none"}</dd>
            </dl>
          );
        })}
      </section>
      <section data-element="brand.eras.vote" style={{ display: "grid", gap: "1.5rem", maxWidth: "40rem", marginTop: "3rem" }}>
        <h2 className="heading" style={{ margin: 0, fontSize: "1.4rem" }}>
          Is this still the product it was on its first day?
        </h2>
        <Choose
          collection="day-one-answers"
          options={[
            { key: "yes", label: "Yes" },
            { key: "no", label: "No" },
          ]}
          initial={counts.choices}
        />
      </section>
    </main>
  );
}
