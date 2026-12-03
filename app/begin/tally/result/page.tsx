import Link from "next/link";
import { Scene } from "@/design";
import { tally, type Tally } from "@/lib/store";
import { BEGIN_OPTIONS } from "@/app/begin/options";

export const dynamic = "force-dynamic";

// The running totals of the answers to /begin, as counts only.
async function readAnswers(): Promise<Tally | null> {
  try {
    return await tally("begin-answers");
  } catch {
    return null;
  }
}

export default async function BeginTallyResult() {
  const answers = await readAnswers();
  const counts = answers?.choices ?? {};
  const totals = BEGIN_OPTIONS.map((o) => ({ key: o.value, label: o.label, count: counts[o.value] ?? 0 }));

  return (
    <main className="pad">
      <Scene className="begin-result">
        <section data-element="begin.tally.result" style={{ maxWidth: "40rem" }}>
          <h1 className="heading" style={{ margin: "0 0 2rem", textAlign: "left" }}>
            Running totals
          </h1>
          <ol style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {totals.map((t, i) => (
              <li
                key={t.key}
                data-total={t.key}
                style={{
                  display: "grid",
                  gridTemplateColumns: "2.5rem 1fr auto",
                  alignItems: "baseline",
                  gap: "1rem",
                  padding: "1rem 0",
                  borderTop: "1px solid var(--era-ink)",
                }}
              >
                <span aria-hidden="true" style={{ color: "var(--era-accent)" }}>
                  {i + 1}
                </span>
                <span>{t.label}</span>
                <span className="metric" style={{ fontSize: "2.75rem", lineHeight: 1 }}>
                  {t.count}
                </span>
              </li>
            ))}
          </ol>
          <p style={{ margin: "2rem 0 0" }}>
            <Link href="/begin/tally" style={{ color: "var(--era-accent)" }}>
              Back to the tally
            </Link>
          </p>
        </section>
      </Scene>
    </main>
  );
}
