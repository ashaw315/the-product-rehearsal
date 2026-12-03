"use client";

import { useState } from "react";

// A swatch that copies its value to the clipboard and confirms with a word.
export function CopySwatch({ name, value }: { name: string; value: string }) {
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
    <div data-swatch={name} data-value={value} style={{ display: "grid", gap: "0.5rem", justifyItems: "start" }}>
      <span
        aria-hidden="true"
        style={{ display: "block", width: "5rem", height: "5rem", background: value, border: "1px solid var(--era-ink)", borderRadius: "8px" }}
      />
      <span className="label" style={{ margin: 0 }}>
        {name}
      </span>
      <span className="mono" style={{ margin: 0 }}>
        {value}
      </span>
      <button
        type="button"
        data-action="main"
        onClick={copy}
        style={{
          padding: "0.35rem 0.75rem",
          background: "var(--era-accent)",
          color: "var(--era-ground)",
          border: "none",
          borderRadius: "8px",
          font: "inherit",
          cursor: "pointer",
        }}
      >
        {copied ? "Copied" : "Copy value"}
      </button>
    </div>
  );
}
