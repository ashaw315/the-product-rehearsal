"use client";

import { useState } from "react";
import { send } from "@/lib/store-client";
import { actionButton, heat, tilt } from "@/app/components/craft";

// The single Give reach button. Each press adds exactly one to reach-presses,
// and the count shown is the total the store returns.
export default function ReachPress({ initial }: { initial: number }) {
  const [count, setCount] = useState(initial);
  const [failed, setFailed] = useState(false);

  async function give() {
    setFailed(false);
    try {
      const tally = await send("reach-presses", {});
      setCount(tally.total);
    } catch {
      setFailed(true);
    }
  }

  return (
    <div data-element="reach.press" style={{ display: "grid", gap: "1.25rem", justifyItems: "start" }}>
      <button
        type="button"
        data-action="main"
        onClick={give}
        style={{ ...actionButton, ...tilt(1), ...heat, fontSize: "1.25rem", padding: "0.9rem 1.5rem" }}
      >
        Give reach
      </button>
      <p data-element="reach.count" style={{ margin: 0 }}>
        <span className="mono" style={{ fontSize: "2.25rem" }}>
          {count}
        </span>
      </p>
      <p style={{ margin: 0 }}>This count is the total reach given so far</p>
      {failed ? <p role="alert">The press did not record. Try again.</p> : null}
    </div>
  );
}
