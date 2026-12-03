"use client";

import { useState } from "react";
import { send } from "@/lib/store-client";
import { buttonStyle, rowStyle } from "./ui";

// A quiet option is drawn in the ground colour with an ink border, so the
// page's lead option, the accent button, is the one that stands out.
export type Option = { key: string; label: string; quiet?: boolean };

const quietStyle = { ...buttonStyle, background: "var(--era-ground)", color: "var(--era-ink)" };

// A set of fixed choices. Each button is the page's main action: a press adds
// one entry for its key to the collection (and to any `also` collections), and
// the running counts are shown. Only the key is sent, never free text.
export function Choose({
  collection,
  also = [],
  options,
  initial,
  row = false,
  after,
}: {
  collection: string;
  also?: string[];
  options: Option[];
  initial: Record<string, number>;
  // Lay the choices out in one row instead of a column.
  row?: boolean;
  // Where the visitor goes once a choice is recorded, if anywhere. The chosen key
  // is passed on as the choice query parameter.
  after?: string;
}) {
  const [counts, setCounts] = useState<Record<string, number>>(initial);
  const [error, setError] = useState<string | null>(null);

  async function press(key: string) {
    try {
      const [main] = await Promise.all([
        send(collection, { choice: key }),
        ...also.map((name) => send(name, { choice: key })),
      ]);
      setCounts(main.choices ?? {});
      setError(null);
      if (after) {
        const sep = after.includes("?") ? "&" : "?";
        window.location.assign(`${after}${sep}choice=${encodeURIComponent(key)}`);
      }
    } catch (caught) {
      setError((caught as Error).message);
    }
  }

  return (
    <div>
      <div
        style={{
          display: "flex",
          flexDirection: row ? "row" : "column",
          flexWrap: "wrap",
          gap: "1.25rem",
          alignItems: row ? "center" : "flex-start",
        }}
      >
        {options.map((o) => (
          <button key={o.key} type="button" data-action="main" onClick={() => press(o.key)} style={o.quiet ? quietStyle : buttonStyle}>
            {o.label}
          </button>
        ))}
      </div>
      <ol style={{ listStyle: "none", padding: 0, margin: "2rem 0 0" }}>
        {options.map((o) => (
          <li key={o.key} style={rowStyle}>
            <span>{o.label}</span>
            <span className="mono">{counts[o.key] ?? 0}</span>
          </li>
        ))}
      </ol>
      {error ? <p className="label" role="alert">{error}</p> : null}
    </div>
  );
}
