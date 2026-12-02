"use client";

import { useState } from "react";
import { send } from "@/lib/store-client";
import { actionButton, heat, tilt } from "@/app/components/craft";
import { REACH_CHOICES, type ReachChoice } from "./choices";

// Pick exactly one of three choices, then add it. The selected choice takes the
// accent bar and the era's weight before it is counted in reach-choices.
export default function ReachChoose() {
  const [picked, setPicked] = useState<ReachChoice | null>(null);
  const [total, setTotal] = useState<number | null>(null);
  const [failed, setFailed] = useState(false);

  async function add() {
    if (!picked) return;
    setFailed(false);
    try {
      const tally = await send("reach-choices", { choice: picked });
      setTotal(tally.choices?.[picked] ?? 0);
    } catch {
      setFailed(true);
    }
  }

  return (
    <div data-element="reach.choose.choices" style={{ display: "grid", gap: "1rem", maxWidth: "36rem" }}>
      <ul role="radiogroup" aria-label="Choose one reach" style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "0.75rem" }}>
        {REACH_CHOICES.map((choice) => {
          const selected = picked === choice;
          return (
            <li key={choice} style={{ ...tilt(1), ...(selected ? heat : {}) }}>
              <button
                type="button"
                role="radio"
                aria-checked={selected}
                data-action="main"
                onClick={() => {
                  setPicked(choice);
                  setTotal(null);
                }}
                style={{ ...actionButton, width: "100%", textAlign: "left", fontSize: "1.15rem", background: selected ? "var(--era-ink)" : "var(--era-accent)" }}
              >
                {choice}
              </button>
            </li>
          );
        })}
      </ul>
      <button type="button" data-action="main" disabled={!picked} onClick={add} style={{ ...actionButton, justifySelf: "start" }}>
        Add my choice
      </button>
      {total !== null ? <p role="status">Added. This choice now has {total}.</p> : null}
      {failed ? <p role="alert">The choice did not record. Try again.</p> : null}
    </div>
  );
}
