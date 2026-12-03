"use client";

import { useState } from "react";
import { send } from "@/lib/store-client";
import type { Option } from "./PressChoices";

// Picks exactly one of a fixed list and submits it to a feature store
// collection. The first option starts picked, so the submit control is enabled
// on load. On success the visitor goes to `next`, if given; otherwise the
// counts are shown here.
export function ChoicePicker({
  collection,
  options,
  submitLabel,
  next,
}: {
  collection: string;
  options: Option[];
  submitLabel: string;
  next?: string;
}) {
  const [picked, setPicked] = useState(options[0]?.value ?? "");
  const [counts, setCounts] = useState<Record<string, number> | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit() {
    setBusy(true);
    setError(null);
    try {
      const tally = await send(collection, { choice: picked });
      if (next) {
        window.location.assign(next);
        return;
      }
      setCounts(tally.choices ?? {});
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        void submit();
      }}
      style={{ display: "grid", gap: "1rem", maxWidth: "32rem" }}
    >
      <fieldset style={{ border: "none", padding: 0, margin: 0, display: "grid", gap: "0.5rem" }}>
        {options.map((o, i) => (
          <label
            key={o.value}
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: "0.75rem",
              padding: "0.9rem 1.1rem",
              borderRadius: "8px",
              border: "1px solid var(--era-ink)",
              borderTop: "1px solid var(--era-ink)",
              background: "var(--era-ground)",
              cursor: "pointer",
            }}
          >
            <input
              type="radio"
              name={collection}
              value={o.value}
              checked={picked === o.value}
              onChange={() => setPicked(o.value)}
              style={{ accentColor: "var(--era-accent)" }}
            />
            <span aria-hidden="true" style={{ color: "var(--era-accent)" }}>
              {i + 1}
            </span>
            <span>{o.label}</span>
          </label>
        ))}
      </fieldset>
      <button
        type="submit"
        data-action="main"
        disabled={busy || !picked}
        style={{
          justifySelf: "start",
          padding: "0.7rem 1.4rem",
          background: "var(--era-accent)",
          color: "var(--era-ground)",
          border: "none",
          borderRadius: "8px",
          font: "inherit",
          cursor: "pointer",
        }}
      >
        {submitLabel}
      </button>
      {error ? <p role="alert">{error}</p> : null}
      {counts ? (
        <ul aria-label="Counts" style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {options.map((o) => (
            <li key={o.value} style={{ padding: "0.4rem 0", borderTop: "1px solid var(--era-ink)" }}>
              {o.label}: <span className="mono">{counts[o.value] ?? 0}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </form>
  );
}
