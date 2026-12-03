import { rule } from "./styles";

export type Bar = { key: string; label: string; value: number };

// Rows sized by value. The largest row fills the track; every other row is its
// share of that largest, so a zero row has no width at all.
export function barPercent(value: number, max: number): number {
  if (max <= 0 || value <= 0) return 0;
  return Math.round((value / max) * 100);
}

export function Bars({ element, rows, unit = "", tilt = 0 }: { element: string; rows: Bar[]; unit?: string; tilt?: number }) {
  const max = Math.max(0, ...rows.map((r) => r.value));
  return (
    <ol
      data-element={element}
      style={{
        listStyle: "none",
        padding: 0,
        margin: 0,
        transform: tilt ? `rotate(${tilt}deg)` : undefined,
        transformOrigin: "left top",
      }}
    >
      {rows.map((r, i) => {
        const pct = barPercent(r.value, max);
        return (
          <li
            key={r.key}
            data-element={`${element}.row`}
            style={{
              display: "grid",
              gridTemplateColumns: "2.5rem 1fr 5rem",
              gap: "0.75rem",
              alignItems: "center",
              padding: "0.6rem 0",
              borderBottom: rule,
            }}
          >
            <span className="mono" style={{ color: "var(--era-accent)" }}>
              {String(i + 1).padStart(2, "0")}
            </span>
            <span>
              <span style={{ display: "block", color: "var(--era-ink)" }}>{r.label}</span>
              <span style={{ display: "block", background: "var(--era-second)", height: "0.75rem", marginTop: "0.3rem" }}>
                <span
                  data-element={`${element}.bar`}
                  data-width={pct}
                  style={{ display: "block", width: `${pct}%`, height: "100%", background: "var(--era-accent)" }}
                />
              </span>
            </span>
            <span className="mono" data-element={`${element}.count`} style={{ textAlign: "right", color: "var(--era-ink)" }}>
              {r.value}
              {unit}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
