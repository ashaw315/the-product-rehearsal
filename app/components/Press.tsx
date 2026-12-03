"use client";

import { useState } from "react";
import { send } from "@/lib/store-client";
import { button, rule } from "./styles";

export type Option = { key: string; label: string };

// A question with fixed choices. Each press adds one entry to the collection
// and shows the counts back. Each choice is the page's main control.
export function ChoicePress({
  element,
  collection,
  question,
  options,
  initial,
  after,
}: {
  element: string;
  collection: string;
  question: string;
  options: Option[];
  initial: Record<string, number>;
  // A page to go to once the choice is counted.
  after?: string;
}) {
  const [counts, setCounts] = useState<Record<string, number>>(initial);
  const [picked, setPicked] = useState<string | null>(null);
  const [failed, setFailed] = useState<string | null>(null);

  async function press(key: string) {
    setFailed(null);
    try {
      const tally = await send(collection, { choice: key });
      if (tally.choices) setCounts(tally.choices);
      setPicked(key);
      if (after) window.location.assign(after);
    } catch (error) {
      setFailed((error as Error).message);
    }
  }

  return (
    <section data-element={element}>
      <p className="heading" style={{ color: "var(--era-ink)", fontSize: "clamp(1.8rem, 4vw, 2.6rem)", margin: "0 0 2rem" }}>
        {question}
      </p>
      <ul style={{ listStyle: "none", padding: 0, margin: 0, borderTop: rule }}>
        {options.map((o) => {
          const on = picked === o.key;
          return (
            <li key={o.key} style={{ borderBottom: rule, padding: "0.75rem 0", display: "flex", gap: "1rem", alignItems: "center", flexWrap: "wrap" }}>
              <button
                type="button"
                data-action="main"
                aria-pressed={on}
                onClick={() => press(o.key)}
                style={{
                  ...button,
                  background: on ? "var(--era-accent)" : "var(--era-ground)",
                  color: on ? "var(--era-ground)" : "var(--era-accent)",
                }}
              >
                {o.label}
              </button>
              <span className="mono" style={{ color: "var(--era-ink)" }}>
                {counts[o.key] ?? 0}
              </span>
            </li>
          );
        })}
      </ul>
      {failed ? <p role="alert">{failed}</p> : null}
    </section>
  );
}
