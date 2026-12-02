"use client";

import { useState } from "react";
import { send } from "@/lib/store-client";

type Counts = { yes: number; no: number };

// The day-one question. Each press adds one entry to the matching choice in
// day-one-answers, then shows both counts. Nothing else is taken from the visitor.
export default function DayOneVote({ initial }: { initial: Counts | null }) {
  const [counts, setCounts] = useState<Counts | null>(initial);
  const [error, setError] = useState<string | null>(null);

  async function vote(choice: "yes" | "no") {
    setError(null);
    try {
      const tally = await send("day-one-answers", { choice });
      setCounts({ yes: tally.choices?.yes ?? 0, no: tally.choices?.no ?? 0 });
    } catch (caught) {
      setError((caught as Error).message);
    }
  }

  return (
    <div data-element="brand.eras.vote" style={{ margin: "3rem 0 0" }}>
      <p style={{ margin: "0 0 1rem" }}>Is this still the product it was on its first day?</p>
      <div style={{ display: "flex", gap: "0.75rem" }}>
        {(["yes", "no"] as const).map((choice) => (
          <button
            key={choice}
            type="button"
            data-action="main"
            data-element={`brand.eras.vote.${choice}`}
            onClick={() => vote(choice)}
            style={{
              padding: "0.75rem 1.75rem",
              background: "var(--era-second)",
              color: "var(--era-ink)",
              border: "none",
              cursor: "pointer",
            }}
          >
            {choice === "yes" ? "Yes" : "No"}
          </button>
        ))}
      </div>
      {counts ? (
        <div data-element="brand.eras.vote.counts" style={{ margin: "1.25rem 0 0" }}>
          <p style={{ margin: "0 0 0.25rem" }}>Yes: {counts.yes}</p>
          <p style={{ margin: 0 }}>No: {counts.no}</p>
        </div>
      ) : (
        <p style={{ margin: "1.25rem 0 0" }}>The counts cannot be read right now.</p>
      )}
      {error ? <p style={{ margin: "1rem 0 0" }}>{error}</p> : null}
    </div>
  );
}
