"use client";

import { useState } from "react";
import type { Tally } from "@/lib/store";
import { send } from "@/lib/store-client";
import { CHOICES } from "./choices";

// The three choices on /begin. The main control of the page: a press adds one
// entry to begin-choices and shows the three counts. Each row is a hairline
// rule on the plane; the cobalt accent shows only on the row pressed.
export default function BeginChoices() {
  const [picked, setPicked] = useState<string | null>(null);
  const [tally, setTally] = useState<Tally | null>(null);
  const [failed, setFailed] = useState(false);

  async function press(value: string) {
    setFailed(false);
    try {
      setTally(await send("begin-choices", { choice: value }));
      setPicked(value);
    } catch {
      setFailed(true);
    }
  }

  return (
    <div data-element="begin.choices">
      <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
        {CHOICES.map((c) => {
          const chosen = picked === c.value;
          return (
            <li key={c.value}>
              <button
                type="button"
                data-action="main"
                aria-pressed={chosen}
                onClick={() => press(c.value)}
                style={{
                  display: "flex",
                  width: "100%",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "var(--space)",
                  padding: "var(--space) 0",
                  border: 0,
                  borderBottom: "var(--era-rule)",
                  borderRadius: 0,
                  background: chosen ? "var(--era-accent)" : "var(--era-second)",
                  color: chosen ? "var(--era-ground)" : "var(--era-ink)",
                  font: "inherit",
                  textAlign: "left",
                  cursor: "pointer",
                }}
              >
                <span>{c.label}</span>
                {tally ? <span className="mono">{tally.choices?.[c.value] ?? 0}</span> : null}
              </button>
            </li>
          );
        })}
      </ul>
      {failed ? <p className="prose">That press didn&apos;t record. Try again.</p> : null}
    </div>
  );
}
