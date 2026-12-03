import Link from "next/link";
import { tally } from "@/lib/store";
import { Frame } from "@/app/components/Frame";
import { rule } from "@/app/components/styles";

export const dynamic = "force-dynamic";

const CHOICES = ["look around", "read the record", "build something"];

function label(key: string) {
  return key.charAt(0).toUpperCase() + key.slice(1);
}

// /begin/tally/result: the running totals of the answers, as counts only. No
// free text is stored or shown.
export default async function BeginTallyResult() {
  const choices = await tally("begin-choices").then((t) => t.choices ?? {}).catch(() => ({}) as Record<string, number>);
  const rows = CHOICES.map((key) => ({ key, label: label(key), value: choices[key] ?? 0 }));
  const total = rows.reduce((sum, r) => sum + r.value, 0);

  return (
    <Frame element="begin.tally.result.page">
      <h1 className="heading" style={{ margin: "0 0 1.5rem", color: "var(--era-ink)" }}>
        Running totals
      </h1>
      <ol data-element="begin.tally.result.counts" style={{ listStyle: "none", padding: 0, margin: "0 0 1rem", maxWidth: "24rem", borderTop: rule }}>
        {rows.map((r) => (
          <li
            key={r.key}
            data-element="begin.tally.result.count"
            style={{ display: "flex", justifyContent: "space-between", gap: "1rem", borderBottom: rule, padding: "0.5rem 0", color: "var(--era-ink)" }}
          >
            <span>{r.label}</span>
            <span className="mono">{r.value}</span>
          </li>
        ))}
      </ol>
      <p
        data-element="begin.tally.result.total"
        style={{
          display: "flex",
          justifyContent: "space-between",
          gap: "1rem",
          maxWidth: "24rem",
          margin: "0 0 2rem",
          padding: "0.75rem 1rem",
          background: "var(--era-second)",
          color: "var(--era-accent)",
        }}
      >
        <span>Total</span>
        <span className="mono">{total}</span>
      </p>
      <Link href="/begin/tally" data-element="begin.tally.result.back">
        Back to the tally
      </Link>
    </Frame>
  );
}
