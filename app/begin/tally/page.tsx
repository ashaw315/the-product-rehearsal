import Link from "next/link";
import { tally } from "@/lib/store";
import { Frame } from "@/app/components/Frame";
import { Bars } from "@/app/components/Bars";

export const dynamic = "force-dynamic";

const CHOICES = ["look around", "read the record", "build something"];

function label(key: string) {
  return key.charAt(0).toUpperCase() + key.slice(1);
}

// /begin/tally: how visitors answered the one question on /begin, as counts.
// The answers are the begin-choices collection; no free text is stored.
export default async function BeginTally() {
  const choices = await tally("begin-choices").then((t) => t.choices ?? {}).catch(() => ({}) as Record<string, number>);
  const rows = CHOICES.map((key) => ({ key, label: label(key), value: choices[key] ?? 0 }));
  const total = rows.reduce((sum, r) => sum + r.value, 0);

  return (
    <Frame element="begin.tally">
      <h1 className="heading" style={{ margin: "0 0 2rem", color: "var(--era-ink)" }}>
        What visitors chose
      </h1>
      <p data-element="begin.tally.total" className="mono" style={{ margin: "0 0 1.5rem", color: "var(--era-ink)" }}>
        Total answers: {total}
      </p>
      {total === 0 ? (
        <p data-element="begin.tally.empty" className="prose">
          No answers yet
        </p>
      ) : (
        <div style={{ maxWidth: "66%" }}>
          <Bars element="begin.tally.chart" rows={rows} />
        </div>
      )}
      <p style={{ marginTop: "2rem" }}>
        <Link href="/begin" data-element="begin.tally.back">
          Back to the question
        </Link>
      </p>
      <p style={{ marginTop: "1rem" }}>
        <Link href="/begin/tally/result" data-action="main" data-element="begin.tally.result-link">
          See the running totals
        </Link>
      </p>
      <section id="weight-of-answers" data-element="begin.tally.weight" style={{ marginTop: "3rem" }}>
        <h2 className="heading" style={{ margin: "0 0 1rem", color: "var(--era-ink)", fontSize: "clamp(1.2rem, 2vw, 1.6rem)" }}>
          Weight of answers
        </h2>
        <div style={{ maxWidth: "66%", marginBottom: "1.5rem" }}>
          <Bars element="begin.tally.weight.rows" rows={rows} />
        </div>
        <p>
          <a href="#weight-of-answers" data-action="main" data-element="begin.tally.weight.show" style={{ color: "var(--era-accent)" }}>
            Show weight
          </a>
        </p>
        <p>
          <Link href="/begin/tally/result" data-element="begin.tally.weight.result" style={{ color: "var(--era-accent)" }}>
            Read the running totals
          </Link>
        </p>
      </section>
    </Frame>
  );
}
