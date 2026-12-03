import Link from "next/link";
import { Scene } from "@/design";
import { tally, type Tally } from "@/lib/store";
import { Bars } from "@/app/components/Bars";
import { BEGIN_OPTIONS } from "@/app/begin/options";

export const dynamic = "force-dynamic";

// The answers to /begin, as counts. Nothing else is read or shown.
async function readAnswers(): Promise<Tally | null> {
  try {
    return await tally("begin-answers");
  } catch {
    return null;
  }
}

export default async function BeginTally() {
  const answers = await readAnswers();
  const counts = answers?.choices ?? {};
  const rows = BEGIN_OPTIONS.map((o) => ({ key: o.value, label: o.label, count: counts[o.value] ?? 0 }));
  const total = rows.reduce((sum, r) => sum + r.count, 0);

  return (
    <main className="pad">
      <Scene className="begin-tally">
        <section data-element="begin.tally" style={{ maxWidth: "44rem" }}>
          <h1 className="heading" style={{ margin: "0 0 1.5rem", textAlign: "left" }}>
            How visitors answered
          </h1>
          {total === 0 ? (
            <p data-element="begin.tally.empty">No answers yet</p>
          ) : (
            <>
              <div data-element="begin.tally.chart">
                <Bars rows={rows} label="Answers to the one question" />
              </div>
              <p data-element="begin.tally.total" style={{ margin: "1rem 0 0" }}>
                Total answers: <span className="mono">{total}</span>
              </p>
            </>
          )}
          <section
            id="weight-of-answers"
            data-element="begin.tally.weight"
            style={{ margin: "3rem 0 0", borderTop: "1px solid var(--era-ink)", paddingTop: "1.5rem" }}
          >
            <h2 className="label" style={{ margin: "0 0 1rem" }}>
              Weight of answers
            </h2>
            <Bars rows={rows} label="Weight of each answer" />
            <p style={{ margin: "1.25rem 0 0", display: "flex", gap: "1.5rem", flexWrap: "wrap" }}>
              <a href="#weight-of-answers" data-action="main" style={{ color: "var(--era-accent)" }}>
                Show weight
              </a>
              <Link href="/begin/tally/result" style={{ color: "var(--era-accent)" }}>
                Running totals
              </Link>
            </p>
          </section>
          <p style={{ margin: "2rem 0 0", display: "flex", gap: "1.5rem", flexWrap: "wrap" }}>
            <Link href="/begin" style={{ color: "var(--era-accent)" }}>
              Answer the question
            </Link>
            <Link href="/begin/tally/result" data-element="begin.tally.result-link" style={{ color: "var(--era-accent)" }}>
              Running totals
            </Link>
          </p>
        </section>
      </Scene>
    </main>
  );
}
