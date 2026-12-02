"use client";

import { useState } from "react";
import { send } from "@/lib/store-client";
import { actionButton } from "@/app/components/craft";
import { STRIPES, type Stripe } from "../stripes";

// The stripe that marks a superseded record. Picking any stripe counts once in
// stripe-checks, and the page answers whether the pick matched the key.
const ANSWER: Stripe["key"] = "hatched";

export default function StripeCheck() {
  const [reply, setReply] = useState<string | null>(null);

  async function pick(stripe: Stripe) {
    try {
      const tally = await send("stripe-checks", { choice: stripe.key });
      const count = tally.choices?.[stripe.key] ?? 0;
      const verdict = stripe.key === ANSWER ? "That matches the key." : `The key gives Hatched for that meaning.`;
      setReply(`${verdict} ${stripe.name} now has ${count} ${count === 1 ? "pick" : "picks"}.`);
    } catch {
      setReply("The pick did not record. Try again.");
    }
  }

  return (
    <div data-element="brand.colors.check.choices" style={{ display: "grid", gap: "1.25rem" }}>
      <p style={{ fontSize: "1.25rem", margin: 0 }}>Which stripe marks a superseded record?</p>
      <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "0.75rem", gridTemplateColumns: "repeat(auto-fill, minmax(14rem, 1fr))" }}>
        {STRIPES.map((stripe) => (
          <li key={stripe.key}>
            <button
              type="button"
              data-action="main"
              onClick={() => pick(stripe)}
              style={{ ...actionButton, width: "100%", minHeight: "5.5rem", display: "grid", gap: "0.5rem", textAlign: "left", fontSize: "1.1rem" }}
            >
              <span aria-hidden="true" style={{ display: "block", height: "1.5rem", ...stripe.style }} />
              {stripe.name}
            </button>
          </li>
        ))}
      </ul>
      {reply ? <p role="status" style={{ margin: 0, fontSize: "1.1rem" }}>{reply}</p> : null}
    </div>
  );
}
