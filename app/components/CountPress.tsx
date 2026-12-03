"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import { send } from "@/lib/store-client";

// One button that adds one count to a feature store collection, then shows the
// new total beside a caption. The button is the page's one main action.
export default function CountPress({
  element,
  collection,
  choice,
  label,
  initial,
  caption,
  buttonStyle,
  countStyle,
}: {
  element: string;
  collection: string;
  /** For a choice collection: the choice this press counts. */
  choice?: string;
  label: string;
  initial: number;
  caption: ReactNode;
  buttonStyle?: CSSProperties;
  countStyle?: CSSProperties;
}) {
  const [total, setTotal] = useState(initial);
  const [error, setError] = useState<string | null>(null);

  async function press() {
    setError(null);
    try {
      const next = await send(collection, choice === undefined ? {} : { choice });
      setTotal(choice === undefined ? next.total : (next.choices?.[choice] ?? 0));
    } catch {
      setError("That press did not record. Please try again.");
    }
  }

  return (
    <div data-element={element}>
      <button
        type="button"
        data-action="main"
        onClick={press}
        style={{
          padding: "0.75rem 1.5rem",
          background: "var(--era-accent)",
          color: "var(--era-ground)",
          border: "none",
          borderRadius: "8px",
          font: "inherit",
          cursor: "pointer",
          ...buttonStyle,
        }}
      >
        {label}
      </button>
      <p style={{ margin: "2rem 0 0", color: "var(--era-ink)" }}>
        <span style={{ fontFamily: "var(--era-face)", fontSize: "3rem", lineHeight: 1, ...countStyle }}>{total}</span>{" "}
        {caption}
      </p>
      {error ? <p className="label">{error}</p> : null}
    </div>
  );
}
