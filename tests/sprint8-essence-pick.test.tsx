import { describe, it, expect, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// PM-8-29: /essence/where/pick offers exactly four choices, and essence-pick
// accepts only those four keys. The store is mocked.

vi.mock("@/lib/store", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../lib/store")>()),
  tally: () => Promise.resolve({ total: 0, choices: {} }),
}));

import Pick from "../app/essence/where/pick/page";
import declared from "../app/collections.json";
import { collection, entryFor } from "../lib/store";

describe("PM-8-29: pick the one thing you came for", () => {
  it("renders the four choices and a Choose action", async () => {
    const html = renderToStaticMarkup(await Pick());
    for (const label of ["Read the record", "Try the flow", "See what changed", "Look at the roadmap"]) {
      expect(html).toContain(label);
    }
    expect(html.match(/aria-pressed=/g)).toHaveLength(4);
    expect(html).toContain(">Choose<");
  });

  it("accepts only the four named keys into essence-pick, capped at 9999", () => {
    const c = collection("essence-pick");
    expect(c).not.toBeNull();
    expect(c!.cap).toBe(9999);
    for (const key of ["read the record", "try the flow", "see what changed", "look at the roadmap"]) {
      expect(entryFor(c!, { choice: key })).toEqual({ choice: key });
    }
    expect(entryFor(c!, { choice: "something else" })).toBeNull();
    expect(entryFor(c!, {})).toBeNull();
    expect((declared.collections as Record<string, { choices?: string[] }>)["essence-pick"].choices).toHaveLength(4);
  });
});
