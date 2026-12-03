"use client";

import { useState } from "react";
import { send } from "@/lib/store-client";
import { buttonStyle } from "./ui";
import type { Option } from "./Choose";

// A single choice: the visitor selects one option, then presses Choose. With
// no selection, Choose changes nothing and records nothing.
export function Pick({
  collection,
  options,
  initial,
  label = "Choose",
  after,
}: {
  collection: string;
  options: Option[];
  initial: Record<string, number>;
  label?: string;
  // Where the visitor goes once the choice is recorded, if anywhere. The chosen
  // key is passed on as the choice query parameter.
  after?: string;
}) {
  const [selected, setSelected] = useState<string | null>(null);
  const [counts, setCounts] = useState<Record<string, number>>(initial);
  const [error, setError] = useState<string | null>(null);

  async function choose() {
    if (!selected) return;
    try {
      const tally = await send(collection, { choice: selected });
      setCounts(tally.choices ?? {});
      setError(null);
      if (after) {
        const sep = after.includes("?") ? "&" : "?";
        window.location.assign(`${after}${sep}choice=${encodeURIComponent(selected)}`);
      }
    } catch (caught) {
      setError((caught as Error).message);
    }
  }

  return (
    <div>
      <div style={{ display: "flex", flexDirection: "column", gap: "1rem", alignItems: "flex-start" }}>
        {options.map((o) => (
          <button
            key={o.key}
            type="button"
            aria-pressed={selected === o.key}
            onClick={() => setSelected(o.key)}
            style={{
              ...buttonStyle,
              background: selected === o.key ? "var(--era-accent)" : "var(--era-ground)",
              color: selected === o.key ? "var(--era-ground)" : "var(--era-ink)",
            }}
          >
            {o.label} <span className="mono">{counts[o.key] ?? 0}</span>
          </button>
        ))}
      </div>
      <button type="button" data-action="main" onClick={choose} style={{ ...buttonStyle, marginTop: "1.75rem" }}>
        {label}
      </button>
      {error ? <p className="label" role="alert">{error}</p> : null}
    </div>
  );
}
