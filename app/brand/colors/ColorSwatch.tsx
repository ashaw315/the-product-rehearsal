"use client";

import { useState } from "react";

// One swatch of the palette. Pressing it copies the value to the clipboard and
// shows the word Copied. The swatch is painted with the era variable it names.
export default function ColorSwatch({ name, value, cssVar }: { name: string; value: string; cssVar: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      data-action="main"
      onClick={copy}
      style={{
        display: "grid",
        gridTemplateColumns: "5rem 1fr",
        gap: "1rem",
        alignItems: "center",
        width: "100%",
        textAlign: "left",
        padding: "0.75rem",
        background: "var(--era-ground)",
        color: "var(--era-ink)",
        border: "2px solid var(--era-ink)",
        borderRadius: "var(--era-radius)",
        font: "inherit",
        cursor: "pointer",
      }}
    >
      <span aria-hidden="true" style={{ display: "block", height: "5rem", background: cssVar, border: "2px solid var(--era-ink)" }} />
      <span style={{ display: "grid", gap: "0.35rem" }}>
        <span style={{ fontSize: "1.25rem" }}>{name}</span>
        <span className="mono" style={{ fontSize: "1.1rem" }}>
          {value}
        </span>
        <span className="label" role="status">
          {copied ? "Copied" : "Press to copy"}
        </span>
      </span>
    </button>
  );
}
