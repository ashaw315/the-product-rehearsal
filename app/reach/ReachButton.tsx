"use client";

import { useState } from "react";
import { send } from "@/lib/store-client";

// The count stops at this value: the page takes no more presses past it.
export const REACH_LIMIT = 1000000;

// The one control on /reach. Each press adds one to the reach-presses count in
// the feature store, and the page shows the new total.
export default function ReachButton({ initial }: { initial: number | null }) {
  const [count, setCount] = useState<number | null>(initial);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  async function give() {
    setBusy(true);
    setFailed(false);
    try {
      const tally = await send("reach-presses");
      setCount(tally.total);
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  }

  const full = count !== null && count >= REACH_LIMIT;

  return (
    <div
      data-element="reach.panel"
      style={{ background: "var(--era-second)", width: "66%", maxWidth: "100%", padding: "3rem", boxSizing: "border-box" }}
    >
      <p className="declarative" style={{ fontSize: "clamp(3rem, 8vw, 5rem)", lineHeight: 1, margin: "0 0 0.75rem" }}>
        {count === null ? "—" : count.toLocaleString("en-US")}
      </p>
      <p className="label" style={{ margin: "0 0 2.5rem" }}>
        This count is the total reach given so far
      </p>
      <button
        type="button"
        data-action="main"
        disabled={busy || full}
        onClick={give}
        style={{
          background: "var(--era-accent)",
          color: "var(--era-ground)",
          border: "none",
          borderRadius: "6px",
          padding: "0.8rem 1.4rem",
          font: "inherit",
          cursor: busy ? "wait" : "pointer",
        }}
      >
        Give reach
      </button>
      {failed ? (
        <p className="label" style={{ margin: "1.25rem 0 0" }}>
          That press did not register. Try again.
        </p>
      ) : null}
    </div>
  );
}
