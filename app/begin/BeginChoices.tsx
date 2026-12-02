"use client";

import { useState } from "react";
import { send } from "@/lib/store-client";
import type { Tally } from "@/lib/store";
import { BEGIN_CHOICES } from "./choices";

// The one question's three choices. Each press adds one count to its choice in
// begin-choices, which the page shows, and one to begin-answers, which the
// tally page reads. Then it shows the three counts. No free text is taken or
// stored.
export default function BeginChoices() {
  const [tally, setTally] = useState<Tally | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function press(value: string) {
    setError(null);
    try {
      const [shown] = await Promise.all([
        send("begin-choices", { choice: value }),
        send("begin-answers", { choice: value }),
      ]);
      setTally(shown);
    } catch (caught) {
      setError((caught as Error).message);
    }
  }

  return (
    <div data-element="begin.choices">
      {BEGIN_CHOICES.map((choice) => (
        <div key={choice.value} style={{ margin: "0 0 1.5rem" }}>
          <button
            type="button"
            data-action="main"
            data-element={choice.element}
            onClick={() => press(choice.value)}
            style={{
              display: "block",
              width: "100%",
              padding: "1.25rem 1.5rem",
              background: "var(--era-second)",
              color: "var(--era-ink)",
              border: "none",
              borderLeft: "6px solid var(--era-accent)",
              fontWeight: "var(--era-weight)",
              fontSize: "1.1rem",
              textAlign: "left",
              cursor: "pointer",
            }}
          >
            {choice.label}
          </button>
        </div>
      ))}
      {error ? <p style={{ margin: "1rem 0 0" }}>{error}</p> : null}
      {tally ? (
        <ul data-element="begin.counts" style={{ listStyle: "none", padding: 0, margin: "2rem 0 0" }}>
          {BEGIN_CHOICES.map((choice) => (
            <li key={choice.value} style={{ margin: "0 0 0.5rem" }}>
              {choice.label}: {tally.choices?.[choice.value] ?? 0}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
