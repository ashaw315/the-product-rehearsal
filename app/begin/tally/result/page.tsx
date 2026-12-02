import Link from "next/link";
import { readTally } from "@/app/components/store-read";
import { faceOnly, heat } from "@/app/components/craft";
import { BEGIN_CHOICES } from "../../choices";

export const dynamic = "force-dynamic";

// The running totals of the one question, as counts only. No free text is
// stored or shown: each figure is a count of one of the three fixed choices.
export default async function BeginTallyResult() {
  const tally = await readTally("begin-answers");
  const counts = BEGIN_CHOICES.map((choice) => ({ choice, count: tally.choices?.[choice] ?? 0 }));
  const total = counts.reduce((sum, c) => sum + c.count, 0);

  return (
    <main className="pad">
      <section data-element="begin.result.totals" style={{ ...faceOnly, maxWidth: "64rem" }}>
        <p className="label" style={{ margin: "0 0 0.5rem" }}>
          Running totals
        </p>
        <p data-element="begin.result.total" className="declarative" style={{ margin: "0 0 2rem", ...heat }}>
          {total}
        </p>
        <ul data-element="begin.result.counts" style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "1rem" }}>
          {counts.map((c) => (
            <li key={c.choice} data-element={`begin.result.count.${c.choice.replace(/ /g, "-")}`} className="panel" style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "1rem" }}>
              <span style={{ fontSize: "1.5rem" }}>{c.choice}</span>
              <span className="mono" style={{ fontSize: "2.5rem" }}>
                {c.count}
              </span>
            </li>
          ))}
        </ul>
      </section>
      <p style={{ margin: "2.5rem 0 0" }}>
        <Link href="/begin/tally" data-element="begin.result.back" data-action="main">
          Back to the tally
        </Link>
      </p>
    </main>
  );
}
