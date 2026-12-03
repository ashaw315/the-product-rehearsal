import Link from "next/link";
import { Press } from "../../components/Press";
import { readTally } from "../../components/store-read";
import { rowStyle } from "../../components/ui";

export const dynamic = "force-dynamic";

// PM-8-4: how visitors answered the one question on /begin. Each answer is a
// count in begin-answers; no free text is held. The total is the sum of the rows.
export default async function BeginTally() {
  const counts = await readTally("begin-answers");
  const rows = Object.entries(counts.choices).map(([label, n]) => ({ label, n }));
  const total = rows.reduce((sum, r) => sum + r.n, 0);
  const largest = Math.max(1, ...rows.map((r) => r.n));
  const views = await readTally("tally-weight-views");

  return (
    <main className="pad" data-element="begin.tally">
      <section style={{ display: "grid", gap: "2rem", maxWidth: "40rem" }}>
        <h1 className="heading" style={{ margin: 0 }}>
          What visitors chose
        </h1>
        {total === 0 ? (
          <p style={{ margin: 0 }}>No answers yet</p>
        ) : (
          <>
            <ol data-element="begin.tally.chart" style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {rows.map((r) => (
                <li
                  key={r.label}
                  style={{
                    ...rowStyle,
                    display: "grid",
                    gridTemplateColumns: "1fr max-content",
                    gap: "0.5rem 1.5rem",
                    alignContent: "center",
                    minHeight: "4.5rem",
                  }}
                >
                  <span>{r.label}</span>
                  <span className="mono">{r.n}</span>
                  <span style={{ gridColumn: "1 / -1", height: "0.75rem", background: "var(--era-accent)", width: `${(r.n / largest) * 100}%` }} />
                </li>
              ))}
            </ol>
            <p className="mono" style={{ margin: 0 }}>
              Total answers: {total}
            </p>
            <section data-element="begin.tally.weight" style={{ display: "grid", gap: "1.25rem" }}>
              <h2 className="heading" style={{ margin: 0, fontSize: "1.4rem" }}>
                Weight of answers
              </h2>
              <ol style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "0.9rem" }}>
                {rows.map((r) => (
                  <li key={r.label} data-answer={r.label} data-count={r.n}>
                    <span style={{ display: "block" }}>{r.label}</span>
                    <span
                      style={{
                        display: "block",
                        height: "0.75rem",
                        background: "var(--era-accent)",
                        width: `${((r.n / largest) * 100).toFixed(1)}%`,
                      }}
                    />
                  </li>
                ))}
              </ol>
              <div style={{ display: "grid", justifyItems: "start" }}>
                <Press collection="tally-weight-views" label="Show weight" initial={views.total} countMargin="0.5rem 0 0" />
              </div>
            </section>
          </>
        )}
        <p style={{ margin: 0 }}>
          <Link href="/begin/tally/result" data-action="main">
            See the running totals
          </Link>
        </p>
        <p style={{ margin: 0 }}>
          <Link href="/begin">Back to the question</Link>
        </p>
      </section>
    </main>
  );
}
