import { Choose } from "../../components/Choose";
import { readTally } from "../../components/store-read";
import { BRAND_ERAS } from "../../components/eras";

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
