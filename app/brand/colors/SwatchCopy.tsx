"use client";

import { useState } from "react";
import { button } from "@/app/components/styles";

// Copies one palette value to the clipboard and confirms it in a word.
export function SwatchCopy({ value }: { value: string }) {
  const [note, setNote] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setNote("Copied");
    } catch {
      setNote("Not copied");
    }
  }

  return (
    <div style={{ marginTop: "0.6rem", display: "flex", gap: "0.6rem", alignItems: "center" }}>
      <button type="button" onClick={copy} style={{ ...button, padding: "0.4rem 0.75rem", fontSize: "0.9rem" }}>
        Copy value
      </button>
      <span role="status" className="label" style={{ color: "var(--era-ink)" }}>
        {note}
      </span>
    </div>
  );
}
