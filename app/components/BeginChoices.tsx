"use client";

import { useState, type CSSProperties } from "react";
import Link from "next/link";
import { send } from "@/lib/store-client";

// The three fixed choices of the begin flow. Each value is a choice of the
// begin-choices and begin-answers collections; nothing else is stored.
export const BEGIN_CHOICES = [
  { value: "look around", label: "Look around" },
  { value: "read the record", label: "Read the record" },
  { value: "build something", label: "Build something" },
];

const row: CSSProperties = {
  display: "block",
  width: "100%",
  padding: "1rem 1.25rem",
  margin: "0 0 0.5rem",
  background: "var(--era-second)",
  color: "var(--era-ink)",
  border: "none",
  borderBottom: "1px solid var(--era-ink)",
  borderRadius: "8px",
  textAlign: "center",
  font: "inherit",
  cursor: "pointer",
};

// After a press, the three counts and a way back to the homepage.
export function BeginResult({ counts }: { counts: Record<string, number> }) {
  return (
    <div data-element="begin.result">
      <p className="prose">Thank you. Here is how the three choices stand.</p>
      <ul style={{ listStyle: "none", padding: 0, margin: "1rem 0" }}>
        {BEGIN_CHOICES.map((c) => (
          <li key={c.value} style={{ padding: "0.5rem 0", borderBottom: "1px solid var(--era-ink)" }}>
            {c.label}: {counts[c.value] ?? 0}
          </li>
        ))}
      </ul>
      <Link href="/" className="label">
        Back to the homepage
      </Link>
    </div>
  );
}

// The one question's three choices. A press is the page's one main action: it
// records a count against the chosen value in both collections, then shows the
// counts.
export default function BeginChoices() {
  const [counts, setCounts] = useState<Record<string, number> | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function press(value: string) {
    setError(null);
    try {
      const [first] = await Promise.all([
        send("begin-choices", { choice: value }),
        send("begin-answers", { choice: value }),
      ]);
      setCounts(first.choices ?? {});
    } catch {
      setError("That press did not record. Please try again.");
    }
  }

  if (counts) return <BeginResult counts={counts} />;

  return (
    <div data-element="begin.choices">
      {BEGIN_CHOICES.map((c) => (
        <button key={c.value} type="button" data-action="main" style={row} onClick={() => press(c.value)}>
          {c.label}
        </button>
      ))}
      {error ? <p className="label">{error}</p> : null}
    </div>
  );
}
