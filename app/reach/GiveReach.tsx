"use client";

import { useState } from "react";
import { send } from "@/lib/store-client";

// The one button on /reach. Each press adds one entry to reach-presses and
// shows the count, so the visitor sees their weight added to the whole.
export default function GiveReach({ initial }: { initial: number | null }) {
  const [count, setCount] = useState<number | null>(initial);
  const [error, setError] = useState<string | null>(null);

  async function give() {
    setError(null);
    try {
      const tally = await send("reach-presses");
      setCount(tally.total);
    } catch (caught) {
      setError((caught as Error).message);
    }
  }

  return (
    <div data-element="reach.give" style={{ borderBottom: "var(--rule)", padding: "0 0 3rem" }}>
      <button
        type="button"
        data-action="main"
        data-element="reach.give.button"
        onClick={give}
        style={{
          display: "block",
          margin: "0 auto",
          padding: "1.1rem 2.5rem",
          background: "var(--era-ground)",
          color: "var(--era-ink)",
          border: "2px solid var(--era-accent)",
          fontSize: "1.1rem",
          fontWeight: "var(--era-weight)",
          cursor: "pointer",
        }}
      >
        Give reach
      </button>
      <p data-element="reach.count" className="heading" style={{ margin: "2.5rem 0 0" }}>
        {count === null ? "—" : count}
      </p>
      <p style={{ margin: "0.5rem 0 0" }}>This count is the total reach given so far</p>
      {error ? <p style={{ margin: "1rem 0 0" }}>{error}</p> : null}
    </div>
  );
}
