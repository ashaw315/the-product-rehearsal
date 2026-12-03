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
  large = false,
  choice,
}: {
  element: string;
  collection: string;
  label: string;
  initial: number;
  large?: boolean;
  // When set, the press counts this one choice of a choice collection.
  choice?: string;
}) {
  const [total, setTotal] = useState(initial);
  const [failed, setFailed] = useState<string | null>(null);

  async function press() {
    setFailed(null);
    try {
      const tally = await send(collection, choice ? { choice } : {});
      setTotal(choice ? tally.choices?.[choice] ?? 0 : tally.total);
    } catch (error) {
      setFailed((error as Error).message);
    }
  }

  return (
    <div data-element={element} style={{ display: "flex", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
      <button
        type="button"
        data-action="main"
        onClick={press}
        style={large ? { ...button, fontSize: "1.25rem", padding: "1rem 2rem" } : button}
      >
        {label}
      </button>
      <span
        className={large ? "heading" : "mono"}
        data-element={element + ".count"}
        style={large ? { fontSize: "clamp(2.5rem, 6vw, 4rem)", lineHeight: 1, color: "var(--era-ink)" } : { color: "var(--era-ink)" }}
      >
        {total}
      </span>
      {failed ? <p role="alert">{failed}</p> : null}
    </div>
  );
}
