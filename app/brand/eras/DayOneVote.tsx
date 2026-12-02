"use client";

import { useState } from "react";
import { send } from "@/lib/store-client";
import { actionButton, heat } from "@/app/components/craft";

// The day-one vote. Each press adds one to the matching counter in
// day-one-answers, and the counts shown are the totals the store returns.
export default function DayOneVote({ initial }: { initial: { yes: number; no: number } }) {
  const [counts, setCounts] = useState(initial);
  const [failed, setFailed] = useState(false);

  async function vote(choice: "yes" | "no") {
    setFailed(false);
    try {
      const tally = await send("day-one-answers", { choice });
      setCounts({ yes: tally.choices?.yes ?? 0, no: tally.choices?.no ?? 0 });
    } catch {
      setFailed(true);
    }
  }

  return (
    <div data-element="brand.eras.vote" style={{ display: "grid", gap: "1rem", justifyItems: "start" }}>
      <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
        <button type="button" data-action="main" onClick={() => vote("yes")} style={{ ...actionButton, ...heat, fontSize: "1.1rem" }}>
          Yes
        </button>
        <button type="button" data-action="main" onClick={() => vote("no")} style={{ ...actionButton, ...heat, fontSize: "1.1rem" }}>
          No
        </button>
      </div>
      <p data-element="brand.eras.vote.counts" style={{ margin: 0 }}>
        Yes <span className="mono">{counts.yes}</span> · No <span className="mono">{counts.no}</span>
      </p>
      {failed ? <p role="alert">The vote did not record. Try again.</p> : null}
    </div>
  );
}
