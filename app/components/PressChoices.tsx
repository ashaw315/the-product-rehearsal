"use client";

import { useState } from "react";
import { send } from "@/lib/store-client";

// One press records one count against the chosen option in a feature store
// collection. The main control is marked data-action="main" and starts enabled.
// Every option is a fixed value from the collection's declaration; no free text.

export type Option = { value: string; label: string; accent?: boolean };

export function PressChoices({
  collection,
  options,
  alsoRecord = [],
  showCounts = true,
  initial,
  row = false,
}: {
  collection: string;
  options: Option[];
  /** Further collections that receive the same press (for example a tally page's collection). */
  alsoRecord?: string[];
  /** Show the counts after a press (or always, when initial counts are given). */
  showCounts?: boolean;
  /** Counts read on the server for this render. */
  initial?: Record<string, number>;
  /** Lay the options out in a row rather than a column. */
  row?: boolean;
}) {
  const [counts, setCounts] = useState<Record<string, number> | null>(initial ?? null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function press(value: string) {
    setBusy(true);
    setError(null);
    try {
      let tally = await send(collection, { choice: value });
      for (const name of alsoRecord) tally = await send(name, { choice: value });
      setCounts(tally.choices ?? {});
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <ol
        style={{
          listStyle: "none",
          padding: 0,
          margin: 0,
          display: row ? "flex" : "grid",
          flexWrap: "wrap",
          gap: "0.75rem",
          maxWidth: row ? "none" : "32rem",
        }}
      >
        {options.map((o, i) => (
          <li key={o.value} style={row ? { flex: "1 1 8rem" } : undefined}>
            <button
              type="button"
              data-action="main"
              onClick={() => press(o.value)}
              disabled={busy}
              style={{
                width: "100%",
                display: "flex",
                alignItems: "baseline",
                gap: "0.75rem",
                padding: "1rem 1.25rem",
                background: o.accent ? "var(--era-accent)" : "var(--era-second)",
                color: o.accent ? "var(--era-ground)" : "var(--era-ink)",
                border: "1px solid var(--era-ink)",
                borderRadius: "8px",
                font: "inherit",
                textAlign: "left",
                cursor: "pointer",
              }}
            >
              <span aria-hidden="true" style={{ color: o.accent ? "var(--era-ground)" : "var(--era-accent)", fontFamily: "var(--era-face)", fontVariantNumeric: "tabular-nums" }}>
                {i + 1}
              </span>
              <span>{o.label}</span>
            </button>
          </li>
        ))}
      </ol>
      {error ? <p role="alert">{error}</p> : null}
      {showCounts && counts ? (
        <ul aria-label="Counts" style={{ listStyle: "none", padding: 0, margin: "1.5rem 0 0" }}>
          {options.map((o) => (
            <li key={o.value} style={{ padding: "0.5rem 0", borderTop: "1px solid var(--era-ink)" }}>
              {o.label}: <span className="mono">{counts[o.value] ?? 0}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
