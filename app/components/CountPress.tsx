"use client";

import { useState } from "react";
import Link from "next/link";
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
  afterHref,
  afterLabel,
}: {
  element: string;
  collection: string;
  label: string;
  initial: number;
  large?: boolean;
  // When set, the press counts this one choice of a choice collection.
  choice?: string;
  // A link shown once the press has been counted.
  afterHref?: string;
  afterLabel?: string;
}) {
  const [total, setTotal] = useState(initial);
  const [pressed, setPressed] = useState(false);
  const [failed, setFailed] = useState<string | null>(null);

  async function press() {
    setFailed(null);
    try {
      const tally = await send(collection, choice ? { choice } : {});
      setTotal(choice ? tally.choices?.[choice] ?? 0 : tally.total);
      setPressed(true);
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
      {pressed && afterHref ? (
        <Link href={afterHref} style={{ color: "var(--era-accent)" }}>
          {afterLabel ?? afterHref}
        </Link>
      ) : null}
      {failed ? <p role="alert">{failed}</p> : null}
    </div>
  );
}
