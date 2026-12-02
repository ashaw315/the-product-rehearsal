"use client";

import { useState } from "react";
import Link from "next/link";
import { send } from "@/lib/store-client";
import type { Tally } from "@/lib/store";
import { actionButton } from "@/app/components/craft";
import { BEGIN_CHOICES, type BeginChoice } from "./choices";

// The one question's three choices. A press counts once in begin-choices, and
// once in begin-answers, which the tally page reads. Only the choice is sent.
export default function BeginChoices() {
  const [tally, setTally] = useState<Tally | null>(null);
  const [failed, setFailed] = useState(false);

  async function press(choice: BeginChoice) {
    setFailed(false);
    try {
      const [mine] = await Promise.all([
        send("begin-choices", { choice }),
        send("begin-answers", { choice }),
      ]);
      setTally(mine);
    } catch {
      setFailed(true);
    }
  }

  if (tally) {
    return (
      <section data-element="begin.result" style={{ maxWidth: "40rem" }}>
        <p style={{ fontSize: "1.25rem", margin: "0 0 1rem" }}>Thank you. Here is what visitors have chosen so far.</p>
        <ul data-element="begin.result.counts" style={{ listStyle: "none", padding: 0, margin: "0 0 1.5rem" }}>
          {BEGIN_CHOICES.map((choice) => (
            <li key={choice} style={{ fontSize: "1.25rem", padding: "0.35rem 0" }}>
              {choice}: <span className="mono">{tally.choices?.[choice] ?? 0}</span>
            </li>
          ))}
        </ul>
        <p style={{ margin: 0 }}>
          <Link href="/begin/tally" data-element="begin.result.tally-link">
            See what other visitors chose
          </Link>
        </p>
      </section>
    );
  }

  return (
    <div data-element="begin.choices" role="group" aria-label="What brought you here today?" style={{ display: "grid", gap: "0.75rem", maxWidth: "32rem" }}>
      {BEGIN_CHOICES.map((choice) => (
        <button
          key={choice}
          type="button"
          data-action="main"
          onClick={() => press(choice)}
          style={{ ...actionButton, fontSize: "1.25rem", textAlign: "left", padding: "0.9rem 1.2rem" }}
        >
          {choice}
        </button>
      ))}
      {failed ? <p role="alert">The press did not record. Try again.</p> : null}
    </div>
  );
}
