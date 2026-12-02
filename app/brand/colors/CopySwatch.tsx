"use client";

import { useState } from "react";

// One palette swatch: its colour, its name and value, and a copy action. The
// value is copied to the clipboard and the page confirms with the word Copied.
export default function CopySwatch({
  name,
  value,
  token,
  element,
}: {
  name: string;
  value: string;
  token: string;
  element: string;
}) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setState("copied");
    } catch {
      setState("failed");
    }
  }

  return (
    <div data-element={element} style={{ flex: "1 1 0", minWidth: 0 }}>
      <div
        aria-hidden="true"
        style={{
          height: "6rem",
          borderRadius: "6px",
          border: "var(--rule)",
          background: `var(${token})`,
        }}
      />
      <p style={{ margin: "0.75rem 0 0.25rem", fontWeight: "var(--era-weight)" }}>{name}</p>
      <p style={{ margin: "0 0 0.75rem", fontFamily: "var(--font-mono), monospace" }}>{value}</p>
      <button
        type="button"
        data-action="main"
        data-element={`${element}.copy`}
        onClick={copy}
        style={{
          padding: "0.5rem 0.9rem",
          background: "var(--era-accent)",
          color: "var(--era-ground)",
          border: "none",
          cursor: "pointer",
        }}
      >
        Copy
      </button>
      {state === "copied" ? <span style={{ marginLeft: "0.75rem" }}>Copied</span> : null}
      {state === "failed" ? <span style={{ marginLeft: "0.75rem" }}>Not copied</span> : null}
    </div>
  );
}
