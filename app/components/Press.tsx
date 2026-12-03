"use client";

import { useState } from "react";
import { send } from "@/lib/store-client";
import { buttonStyle } from "./ui";

// One main button for a count: each press adds one entry to the collection and
// shows the new total. The total is the only thing the visitor sees.
export function Press({ collection, label, initial }: { collection: string; label: string; initial: number }) {
  const [total, setTotal] = useState(initial);
  const [error, setError] = useState<string | null>(null);

  async function press() {
    try {
      const tally = await send(collection, {});
      setTotal(tally.total);
      setError(null);
    } catch (caught) {
      setError((caught as Error).message);
    }
  }

  return (
    <div>
      <button type="button" data-action="main" onClick={press} style={buttonStyle}>
        {label}
      </button>
      <p className="mono" style={{ margin: "1rem 0 0" }}>
        {total}
      </p>
      {error ? <p className="label" role="alert">{error}</p> : null}
    </div>
  );
}
