"use client";

import { useState } from "react";
import { send } from "@/lib/store-client";

// A single count button. Each press adds one entry to the collection (a count
// takes no value) and shows the running total the store returns.
export function CountPress({
  collection,
  label,
  initial,
  alsoRecord = [],
}: {
  collection: string;
  label: string;
  initial: number;
  alsoRecord?: string[];
}) {
  const [total, setTotal] = useState(initial);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function press() {
    setBusy(true);
    setError(null);
    try {
      let tally = await send(collection, {});
      for (const name of alsoRecord) tally = await send(name, {});
      setTotal(tally.total);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <button
        type="button"
        data-action="main"
        onClick={press}
        disabled={busy}
        style={{
          padding: "0.9rem 2rem",
          background: "var(--era-accent)",
          color: "var(--era-ground)",
          border: "none",
          borderRadius: "8px",
          font: "inherit",
          fontSize: "1.125rem",
          cursor: "pointer",
        }}
      >
        {label}
      </button>
      {error ? <p role="alert">{error}</p> : null}
      <output data-count={total} style={{ display: "block", marginTop: "2rem", fontSize: "2.5rem", lineHeight: 1.1 }}>
        {total}
      </output>
    </div>
  );
}
