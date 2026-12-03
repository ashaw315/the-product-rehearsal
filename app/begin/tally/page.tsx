import Link from "next/link";
import { BEGIN_CHOICES } from "@/app/components/begin-flow";
import { readTally } from "@/app/components/read-tally";

export const dynamic = "force-dynamic";

// How visitors answered the one question on /begin. Each answer is a count in
// the begin-answers collection; the page shows the counts and no free text.
export default async function BeginTally() {
  const tally = await readTally("begin-answers");
  const rows = BEGIN_CHOICES.map((c) => ({ label: c.label, count: tally.choices?.[c.value] ?? 0 }));
  const total = rows.reduce((sum, r) => sum + r.count, 0);
  const largest = Math.max(1, ...rows.map((r) => r.count));

  return (
    <main className="pad" data-element="begin.tally.page" style={{ textAlign: "left", padding: "4rem 1rem", maxWidth: "28rem", margin: "0 auto" }}>
      <h1 className="heading" data-element="begin.tally.heading" style={{ margin: "0 0 2rem" }}>
        How visitors answered
      </h1>
      {total === 0 ? (
        <p data-element="begin.tally.empty" className="prose">
          No answers yet
        </p>
      ) : (
        <div data-element="begin.tally.chart" style={{ width: "100%" }}>
          {rows.map((r) => (
            <div key={r.label} data-element="begin.tally.row" style={{ margin: "0 0 1.75rem" }}>
              <p className="label" style={{ margin: "0 0 0.5rem", color: "var(--era-ink)" }}>
                {r.label}: {r.count}
              </p>
              <div
                style={{
                  width: `${Math.round((r.count / largest) * 1000) / 10}%`,
                  height: "0.75rem",
                  background: "var(--era-accent)",
                }}
              />
            </div>
          ))}
        </div>
      )}
      <p data-element="begin.tally.total" className="prose" style={{ margin: "2rem 0" }}>
        Total answers: {total}
      </p>
      <section data-element="begin.tally.weight" style={{ width: "100%", margin: "3rem 0 0" }}>
        <h2 className="label" style={{ margin: "0 0 1.25rem", color: "var(--era-ink)" }}>
          Weight of answers
        </h2>
        {[...rows]
          .sort((a, b) => b.count - a.count)
          .map((r) => (
            <div
              key={r.label}
              data-element={`begin.tally.weight.${r.label.toLowerCase().replace(/\s+/g, "-")}`}
              style={{ margin: "0 0 1.25rem" }}
            >
              <p className="label" style={{ margin: "0 0 0.4rem", color: "var(--era-ink)" }}>
                {r.label}: {r.count}
              </p>
              <div
                style={{
                  width: `${Math.round((r.count / largest) * 1000) / 10}%`,
                  height: "0.75rem",
                  background: "var(--era-accent)",
                }}
              />
            </div>
          ))}
        <Link href="/begin/tally/result" data-action="main" data-element="begin.tally.weight.show">
          Show weight
        </Link>
      </section>
      <p data-element="begin.tally.result-link" style={{ margin: "2.5rem 0 1rem" }}>
        <Link href="/begin/tally/result">See the result</Link>
      </p>
      <p data-element="begin.tally.links" style={{ margin: 0 }}>
        <Link href="/begin" data-element="begin.tally.back">
          Begin
        </Link>
      </p>
    </main>
  );
}
