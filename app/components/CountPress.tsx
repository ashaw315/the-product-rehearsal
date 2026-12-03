"use client";

import { useState } from "react";
import { send } from "@/lib/store-client";
import { button } from "./styles";

// One button that adds one count to a collection, and the total beside it.
export function CountPress({
  element,
  collection,
  label,
  initial,
}: {
  element: string;
  collection: string;
  label: string;
  initial: number;
}) {
  const [total, setTotal] = useState(initial);
  const [failed, setFailed] = useState<string | null>(null);

  async function press() {
    setFailed(null);
    try {
      const tally = await send(collection, {});
      setTotal(tally.total);
    } catch (error) {
      setFailed((error as Error).message);
    }
  }

  return (
    <div data-element={element} style={{ display: "flex", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
      <button type="button" data-action="main" onClick={press} style={button}>
        {label}
      </button>
      <span className="mono" data-element={element + ".count"} style={{ color: "var(--era-ink)" }}>
        {total}
      </span>
      {failed ? <p role="alert">{failed}</p> : null}
    </div>
  );
}
