import Link from "next/link";
import { tally } from "@/lib/store";
import { BEGIN_CHOICES } from "../choices";

export const dynamic = "force-dynamic";

// How visitors answered the one question on /begin. Each answer is a count in
// the begin-answers collection; no free text is stored, so none is shown.
export default async function BeginTally() {
  let rows: { element: string; label: string; count: number }[] | null = null;
  try {
    const result = await tally("begin-answers");
    rows = BEGIN_CHOICES.map((c) => ({
      element: c.element.replace("begin.choice.", "begin.tally.row."),
      label: c.label,
      count: result.choices?.[c.value] ?? 0,
    }));
  } catch {
    rows = null;
  }

  const total = rows ? rows.reduce((sum, r) => sum + r.count, 0) : 0;
  const largest = rows ? Math.max(1, ...rows.map((r) => r.count)) : 1;

  return (
    <main className="pad" data-element="begin.tally.page" style={{ maxWidth: "36rem", margin: "0 auto" }}>
      <h1 className="heading" data-element="begin.tally.title" style={{ margin: "0 0 2rem" }}>
        How visitors answered
      </h1>
      {rows === null ? (
        <p data-element="begin.tally.unavailable">The answers cannot be read right now.</p>
      ) : total === 0 ? (
        <p data-element="begin.tally.empty">No answers yet</p>
      ) : (
        <div data-element="begin.tally.chart" style={{ width: "60%" }}>
          <p data-element="begin.tally.total" style={{ margin: "0 0 1.5rem" }}>
            Total answers: {total}
          </p>
          <div className="rule-top" style={{ paddingTop: "1.25rem" }}>
            {rows.map((r) => (
              <div key={r.element} data-element={r.element} style={{ margin: "0 0 1.25rem" }}>
                <p style={{ margin: "0 0 0.4rem", fontSize: "1.1rem" }}>
                  {r.label}: {r.count}
                </p>
                <div
                  style={{
                    width: `${(r.count / largest) * 100}%`,
                    minWidth: r.count > 0 ? "0.5rem" : 0,
                    height: "1.5rem",
                    background: "var(--era-accent)",
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      )}
      <p data-element="begin.tally.back" style={{ margin: "2.5rem 0 0" }}>
        <Link href="/begin">Answer the question</Link>
      </p>
    </main>
  );
}
