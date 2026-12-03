"use client";

import { useState } from "react";
import { send } from "@/lib/store-client";
import { button, rule } from "./styles";

export type Option = { key: string; label: string };

// One choice from a short list, made with the Choose button. Nothing is counted
// until a selection is made and Choose is pressed; with no selection, Choose
// changes nothing and records nothing. When a page is given, the reader is sent
// there with the chosen key as ?choice=.
export function PickChoose({
  element,
  collection,
  question,
  options,
  after,
}: {
  element: string;
  collection: string;
  question: string;
  options: Option[];
  after?: string;
}) {
  const [picked, setPicked] = useState<string | null>(null);
  const [failed, setFailed] = useState<string | null>(null);

  async function choose() {
    if (!picked) return;
    setFailed(null);
    try {
      await send(collection, { choice: picked });
      if (after) window.location.assign(`${after}?choice=${encodeURIComponent(picked)}`);
    } catch (error) {
      setFailed((error as Error).message);
    }
  }

  return (
    <section data-element={element}>
      <p className="heading" style={{ color: "var(--era-ink)", fontSize: "clamp(1.6rem, 3.5vw, 2.2rem)", margin: "0 0 1.5rem" }}>
        {question}
      </p>
      <ul style={{ listStyle: "none", padding: 0, margin: "0 0 1.5rem", borderTop: rule, maxWidth: "36rem" }}>
        {options.map((o) => {
          const on = picked === o.key;
          return (
            <li key={o.key} style={{ borderBottom: rule }}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => setPicked(o.key)}
                style={{
                  display: "block",
                  width: "100%",
                  textAlign: "left",
                  padding: "0.75rem 1rem",
                  background: on ? "var(--era-second)" : "var(--era-ground)",
                  color: on ? "var(--era-accent)" : "var(--era-ink)",
                  border: 0,
                  font: "inherit",
                  cursor: "pointer",
                }}
              >
                {o.label}
              </button>
            </li>
          );
        })}
      </ul>
      <button type="button" data-action="main" onClick={choose} style={button}>
        Choose
      </button>
      {failed ? <p role="alert">{failed}</p> : null}
    </section>
  );
}
