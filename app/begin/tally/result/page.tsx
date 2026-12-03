import Link from "next/link";
import { BEGIN_CHOICES } from "@/app/components/begin-flow";
import { readTally } from "@/app/components/read-tally";

export const dynamic = "force-dynamic";

// The running totals of the answers to the one question on /begin. Counts only:
// the begin-answers collection holds no free text, and the page shows none.
export default async function BeginTallyResult() {
  const tally = await readTally("begin-answers");
  const rows = BEGIN_CHOICES.map((c) => ({ label: c.label, count: tally.choices?.[c.value] ?? 0 }));
  const total = rows.reduce((sum, r) => sum + r.count, 0);
  const largest = Math.max(0, ...rows.map((r) => r.count));

  return (
    <main className="pad" data-element="begin.result.page" style={{ padding: "4rem 1rem", textAlign: "center" }}>
      <h1 className="heading" data-element="begin.result.heading" style={{ margin: "0 0 3rem" }}>
        The running totals
      </h1>
      <div data-element="begin.result.column" style={{ maxWidth: "28rem", margin: "0 auto" }}>
        {rows.map((r) => (
          <div
            key={r.label}
            data-element="begin.result.row"
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "baseline",
              padding: "1.5rem 0",
              borderTop: "1px solid var(--era-ink)",
            }}
          >
            <span className="label" style={{ color: "var(--era-ink)" }}>
              {r.label}
            </span>
            <span
              style={{
                fontFamily: "var(--era-face)",
                fontSize: "2.25rem",
                lineHeight: 1,
                color: largest > 0 && r.count === largest ? "var(--era-accent)" : "var(--era-ink)",
              }}
            >
              {r.count}
            </span>
          </div>
        ))}
        <div
          data-element="begin.result.total"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
            padding: "1.5rem 0",
            borderTop: "1px solid var(--era-ink)",
            borderBottom: "1px solid var(--era-ink)",
          }}
        >
          <span className="label" style={{ color: "var(--era-ink)" }}>
            Total
          </span>
          <span style={{ fontFamily: "var(--era-face)", fontSize: "2.25rem", lineHeight: 1, color: "var(--era-ink)" }}>
            {total}
          </span>
        </div>
      </div>
      <p data-element="begin.result.back" style={{ margin: "2.5rem 0 0" }}>
        <Link href="/begin/tally">Back to the tally</Link>
      </p>
    </main>
  );
}
