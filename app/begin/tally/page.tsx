import Link from "next/link";
import { tally } from "@/lib/store";
import { BEGIN_CHOICES } from "../choices";

// How visitors answered the one question on /begin. Each answer is a count in
// the begin-answers collection, drawn as a bar chart. No free text is stored,
// so none is shown.
export const dynamic = "force-dynamic";

export default async function BeginTally() {
  let counts: Record<string, number> = {};
  let failed = false;
  try {
    counts = (await tally("begin-answers")).choices ?? {};
  } catch {
    failed = true;
  }

  const rows = BEGIN_CHOICES.map((c) => ({ label: c.label, n: Math.max(0, Math.floor(counts[c.key] ?? 0)) }));
  const total = rows.reduce((sum, r) => sum + r.n, 0);
  const largest = Math.max(1, ...rows.map((r) => r.n));

  return (
    <main className="pad">
      <section data-element="begin.tally" style={{ paddingTop: "14vh", paddingBottom: "12vh" }}>
        <h1
          className="declarative"
          style={{ fontSize: "clamp(2.25rem, 5vw, 3.75rem)", lineHeight: 1.1, margin: "0 0 3.5rem", textAlign: "left" }}
        >
          How visitors answered
        </h1>
        {failed ? (
          <p className="label">The answers can&apos;t be read right now.</p>
        ) : total === 0 ? (
          <p className="label" data-element="begin.tally.empty">
            No answers yet
          </p>
        ) : (
          <div
            data-element="begin.tally.chart"
            style={{ borderTop: "var(--era-rule)", borderBottom: "var(--era-rule)", margin: "0 0 2rem" }}
          >
            {rows.map((r) => (
              <div key={r.label} style={{ padding: "1.25rem 0", borderTop: "1px solid var(--ink-12)" }}>
                <p className="label" style={{ margin: "0 0 0.5rem" }}>
                  {r.label}
                </p>
                <div style={{ borderLeft: "var(--era-rule)", height: "2.25rem" }}>
                  <div style={{ width: `${(r.n / largest) * 100}%`, height: "100%", background: "var(--era-accent)" }} />
                </div>
                <p className="mono" style={{ margin: "0.5rem 0 0" }}>
                  {r.n}
                </p>
              </div>
            ))}
            <p className="label" style={{ padding: "1.25rem 0 0", margin: 0 }}>
              Total answers: {total}
            </p>
          </div>
        )}
        <Link href="/begin" className="label">
          Begin
        </Link>
      </section>
    </main>
  );
}
