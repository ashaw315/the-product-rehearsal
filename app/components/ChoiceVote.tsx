"use client";

import { useState, type CSSProperties } from "react";
import { send } from "@/lib/store-client";

export type VoteOption = { value: string; label: string };

// A row of buttons that each add one count to a choice collection. The counts
// shown at first come from the server; after a press they come from the store.
export default function ChoiceVote({
  element,
  collection,
  options,
  initial,
  buttonStyle,
}: {
  element: string;
  collection: string;
  options: VoteOption[];
  initial: Record<string, number>;
  buttonStyle?: CSSProperties;
}) {
  const [counts, setCounts] = useState<Record<string, number>>(initial);
  const [error, setError] = useState<string | null>(null);

  async function press(value: string) {
    setError(null);
    try {
      const next = await send(collection, { choice: value });
      setCounts(next.choices ?? {});
    } catch {
      setError("That press did not record. Please try again.");
    }
  }

  return (
    <div data-element={element} style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          data-action="main"
          onClick={() => press(o.value)}
          style={{
            padding: "0.5rem 1.25rem",
            background: "var(--era-ground)",
            color: "var(--era-ink)",
            border: "1px solid var(--era-ink)",
            borderRadius: "8px",
            font: "inherit",
            cursor: "pointer",
            ...buttonStyle,
          }}
        >
          {o.label} <span data-element={`${element}.${o.value}`}>{counts[o.value] ?? 0}</span>
        </button>
      ))}
      {error ? <p className="label" style={{ width: "100%" }}>{error}</p> : null}
    </div>
  );
}
