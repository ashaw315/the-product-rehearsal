"use client";

import Link from "next/link";
import { useState } from "react";
import { send } from "@/lib/store-client";
import { BEGIN_CHOICES } from "./choices";

// The question and its three choices. A press adds one entry to each choice's
// count in the feature store, then shows the counts. No free text is taken.
export default function BeginChoices() {
  const [counts, setCounts] = useState<Record<string, number> | null>(null);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  async function press(choice: string) {
    setBusy(true);
    setFailed(false);
    try {
      const [shown] = await Promise.all([send("begin-choices", { choice }), send("begin-answers", { choice })]);
      setCounts(shown.choices ?? {});
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section data-element="begin.question" style={{ paddingTop: "18vh", paddingBottom: "12vh", maxWidth: "48rem" }}>
      <h1
        className="declarative"
        style={{ fontSize: "clamp(2.25rem, 5vw, 3.75rem)", lineHeight: 1.1, margin: "0 0 3.5rem", textAlign: "left" }}
      >
        What brought you here today?
      </h1>
      <ul
        style={{
          listStyle: "none",
          margin: "0 0 2.5rem",
          padding: 0,
          borderBottom: "var(--era-rule)",
          transform: "rotate(-0.6deg)",
          transformOrigin: "left top",
        }}
      >
        {BEGIN_CHOICES.map((c) => (
          <li key={c.key}>
            <button
              type="button"
              data-action="main"
              disabled={busy}
              onClick={() => press(c.key)}
              style={{
                display: "block",
                width: "100%",
                textAlign: "left",
                background: "var(--era-ground)",
                color: "var(--era-ink)",
                border: "none",
                borderTop: "var(--era-rule)",
                borderRadius: "6px",
                padding: "1.25rem 0.5rem",
                font: "inherit",
                fontSize: "1.5rem",
                cursor: busy ? "wait" : "pointer",
              }}
            >
              {c.label}
            </button>
          </li>
        ))}
      </ul>
      {failed ? <p className="label">That press did not register. Try again.</p> : null}
      {counts ? (
        <ul data-element="begin.counts" style={{ listStyle: "none", margin: "0 0 2.5rem", padding: 0 }}>
          {BEGIN_CHOICES.map((c) => (
            <li key={c.key} className="mono" style={{ padding: "0.5rem 0", borderTop: "var(--era-rule)" }}>
              {c.label}: {counts[c.key] ?? 0}
            </li>
          ))}
        </ul>
      ) : null}
      <p style={{ margin: "0 0 1.5rem" }}>
        <Link href="/begin/tally" className="label">
          See what other visitors chose
        </Link>
      </p>
      <Link href="/" className="label">
        Back to the homepage
      </Link>
    </section>
  );
}
