"use client";

import { useState } from "react";
import { buttonStyle } from "./ui";

// One swatch of the colour key. Its one main action copies the value to the
// clipboard and then says Copied.
export function Swatch({ name, value, label = "Copy" }: { name: string; value: string; label?: string }) {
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
    <div style={{ display: "grid", gridTemplateColumns: "2.5rem 1fr max-content", gap: "1rem", alignItems: "center" }}>
      <span aria-hidden="true" style={{ display: "block", width: "2.5rem", height: "2.5rem", background: value, border: "1px solid var(--era-ink)" }} />
      <span>
        <span className="label" style={{ display: "block" }}>
          {name}
        </span>
        <span className="mono">{value}</span>
      </span>
      <button type="button" data-action="main" onClick={copy} style={buttonStyle}>
        {copied ? "Copied" : label}
      </button>
    </div>
  );
}
