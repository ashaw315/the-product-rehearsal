"use client";

import { useState } from "react";

// A button that copies a value to the clipboard and then shows the word Copied.
export default function CopyValue({ element, label, value }: { element: string; label: string; value: string }) {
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
    <span data-element={element}>
      <button
        type="button"
        data-action="main"
        onClick={copy}
        style={{
          padding: "0.5rem 1rem",
          background: "var(--era-accent)",
          color: "var(--era-ground)",
          border: "none",
          borderRadius: "8px",
          font: "inherit",
          cursor: "pointer",
        }}
      >
        {copied ? "Copied" : label}
      </button>
    </span>
  );
}
