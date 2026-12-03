"use client";

import { useState, type CSSProperties } from "react";
import { send } from "@/lib/store-client";

export type ChoiceOption = { value: string; label: string };

// A short list of fixed choices. The visitor picks exactly one row, which fills
// with the second colour, and then presses the submit button, the page's one
// main action. The press adds one count to the chosen value in the collection.
export default function ChoiceForm({
  element,
  collection,
  options,
  submitLabel,
  rowStyle,
  alwaysPressable = false,
}: {
  element: string;
  collection: string;
  options: ChoiceOption[];
  submitLabel: string;
  rowStyle?: CSSProperties;
  // When true, the main button is pressable before any choice is picked. A press
  // with nothing picked records nothing and asks the visitor to pick first.
  alwaysPressable?: boolean;
}) {
  const [picked, setPicked] = useState<string | null>(null);
  const [recorded, setRecorded] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function submit() {
    if (!picked) {
      setError("Pick one choice first.");
      return;
    }
    setError(null);
    try {
      const next = await send(collection, { choice: picked });
      setRecorded(next.choices?.[picked] ?? 0);
    } catch {
      setError("That choice did not record. Please try again.");
    }
  }

  return (
    <div data-element={element}>
      <ul style={{ listStyle: "none", margin: "0 0 1.5rem", padding: 0 }}>
        {options.map((o) => {
          const on = picked === o.value;
          return (
            <li key={o.value}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => {
                  setPicked(o.value);
                  setRecorded(null);
                }}
                data-element={`${element}.option.${o.value.replace(/[^a-z0-9]+/gi, "-")}`}
                style={{
                  display: "block",
                  width: "100%",
                  padding: "1.25rem 0",
                  background: on ? "var(--era-second)" : "var(--era-ground)",
                  color: "var(--era-ink)",
                  border: "none",
                  borderTop: "1px solid var(--era-ink)",
                  font: "inherit",
                  textAlign: "left",
                  cursor: "pointer",
                  ...rowStyle,
                }}
              >
                <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "8px", background: "var(--era-ground)", color: "var(--era-ink)" }}>
                  {o.label}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <button
        type="button"
        data-action="main"
        disabled={!picked && !alwaysPressable}
        onClick={submit}
        style={{
          padding: "0.75rem 1.5rem",
          background: "var(--era-ink)",
          color: "var(--era-ground)",
          border: "none",
          borderRadius: "8px",
          font: "inherit",
          cursor: picked || alwaysPressable ? "pointer" : "default",
        }}
      >
        {submitLabel}
      </button>
      {recorded !== null ? (
        <p className="label" style={{ margin: "1rem 0 0", color: "var(--era-ink)" }}>
          Recorded. This choice now has {recorded}.
        </p>
      ) : null}
      {error ? <p className="label" style={{ margin: "1rem 0 0" }}>{error}</p> : null}
    </div>
  );
}
