// A column of bars, each sized by its count. The largest row is 100% wide and
// the others are proportional to it. Zero counts give zero-width bars.
// Server-rendered; the caller supplies the counts.

export type BarRow = { key: string; label: string; count: number };

export function barWidth(count: number, max: number): number {
  if (max <= 0 || count <= 0) return 0;
  return Math.round((count / max) * 10000) / 100;
}

export function Bars({ rows, label, fill = "var(--era-accent)" }: { rows: BarRow[]; label: string; fill?: string }) {
  const max = Math.max(0, ...rows.map((r) => r.count));
  return (
    <ol aria-label={label} style={{ listStyle: "none", padding: 0, margin: 0 }}>
      {rows.map((r, i) => (
        <li
          key={r.key}
          data-bar={r.key}
          style={{
            display: "grid",
            gridTemplateColumns: "2rem minmax(7rem, 12rem) minmax(0, 1fr) 3rem",
            alignItems: "center",
            gap: "0.75rem",
            padding: "0.6rem 0",
            borderTop: i === 0 ? "1px solid var(--era-ink)" : "none",
            borderBottom: "1px solid var(--era-ink)",
          }}
        >
          <span aria-hidden="true" style={{ color: "var(--era-accent)" }}>
            {i + 1}
          </span>
          <span>{r.label}</span>
          <span style={{ display: "block", height: "0.75rem", background: "var(--era-second)" }}>
            <span
              data-width={barWidth(r.count, max)}
              style={{ display: "block", height: "100%", width: `${barWidth(r.count, max)}%`, background: fill }}
            />
          </span>
          <span className="mono" style={{ textAlign: "right" }}>
            {r.count}
          </span>
        </li>
      ))}
    </ol>
  );
}
