import Link from "next/link";
import { readTally } from "@/app/components/store-read";
import { faceOnly, heat } from "@/app/components/craft";
import { BEGIN_CHOICES } from "../choices";

export const dynamic = "force-dynamic";

// How visitors answered the one question on /begin. Each answer is a count in
// the begin-answers collection; no free text is stored or shown.
export default async function BeginTally() {
  const tally = await readTally("begin-answers");
  const rows = BEGIN_CHOICES.map((choice) => ({ choice, count: tally.choices?.[choice] ?? 0 }));
  const total = rows.reduce((sum, r) => sum + r.count, 0);
  const largest = Math.max(1, ...rows.map((r) => r.count));

  return (
    <main className="pad">
      <section data-element="begin.tally" style={{ ...faceOnly, maxWidth: "64rem" }}>
        <h1 className="declarative" style={{ margin: "0 0 1.5rem" }}>
          What visitors chose
        </h1>
        {total === 0 ? (
          <p data-element="begin.tally.empty" style={{ fontSize: "1.25rem" }}>
            No answers yet
          </p>
        ) : (
          <>
            <ol data-element="begin.tally.chart" style={{ listStyle: "none", padding: 0, margin: "0 0 1.5rem", display: "grid", gap: "1rem" }}>
              {rows.map((r) => (
                <li key={r.choice} data-element={`begin.tally.row.${r.choice.replace(/ /g, "-")}`} style={{ display: "grid", gap: "0.35rem" }}>
                  <span style={{ fontSize: "1.25rem" }}>
                    {r.choice}: <span className="mono">{r.count}</span>
                  </span>
                  <span
                    aria-hidden="true"
                    style={{ display: "block", height: "1.25rem", width: `${(r.count / largest) * 100}%`, background: "var(--era-accent)", borderRadius: "var(--era-radius)" }}
                  />
                </li>
              ))}
            </ol>
            <p data-element="begin.tally.total" style={{ ...heat, fontSize: "1.25rem", margin: 0 }}>
              Total answers: <span className="mono">{total}</span>
            </p>
          </>
        )}
      </section>
      <p style={{ margin: "2.5rem 0 0", display: "flex", gap: "1.5rem", flexWrap: "wrap" }}>
        <Link href="/begin" data-element="begin.tally.back">
          Back to the question
        </Link>
        <Link href="/begin/tally/result" data-element="begin.tally.result-link">
          Read the running totals
        </Link>
      </p>
    </main>
  );
}
