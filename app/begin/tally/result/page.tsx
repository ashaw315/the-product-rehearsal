import { readTally } from "../../../components/store-read";

export const dynamic = "force-dynamic";

// PM-8-12: the running totals of answers to the one question, as counts only.
// No free text is stored or shown.
export default async function BeginTallyResult() {
  const counts = await readTally("begin-answers");
  const rows = Object.entries(counts.choices);
  return (
    <main className="pad" data-element="begin.tally.result">
      <section style={{ display: "grid", gap: "1.5rem", maxWidth: "32rem" }}>
        <h1 className="heading" style={{ margin: 0 }}>
          Running totals
        </h1>
        <dl style={{ display: "grid", gridTemplateColumns: "1fr max-content", gap: "0.75rem 2rem", margin: 0 }}>
          {rows.map(([label, n]) => (
            <div key={label} style={{ display: "contents" }}>
              <dt>{label}</dt>
              <dd className="mono" style={{ margin: 0 }}>
                {n}
              </dd>
            </div>
          ))}
          <div style={{ display: "contents" }}>
            <dt>Total</dt>
            <dd className="mono" style={{ margin: 0 }}>
              {counts.total}
            </dd>
          </div>
        </dl>
      </section>
    </main>
  );
}
