import { describe, it, expect, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// PM-8-39: /reach/pick shows four reach choices as buttons, and reach-picks holds
// counts only and rejects an entry beyond its cap of twenty. The store is mocked.

vi.mock("@/lib/store", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../lib/store")>()),
  tally: () => Promise.resolve({ total: 3, choices: { "more readers": 3, "more builders": 0, "more visitors": 0, "more trust": 0 } }),
}));

import PickReach from "../app/reach/pick/page";
import declared from "../app/collections.json";
import { collection, entryFor } from "../lib/store";

describe("PM-8-39: pick the reach you want", () => {
  it("shows exactly four reach choices as buttons, with the current counts", async () => {
    const html = renderToStaticMarkup(await PickReach());
    expect(html.match(/data-action="main"/g)).toHaveLength(4);
    for (const label of ["More readers", "More builders", "More visitors", "More trust"]) expect(html).toContain(label);
    expect(html).toContain(">3<");
  });

  it("caps reach-picks at twenty entries and accepts only the four named choices", () => {
    const c = collection("reach-picks");
    expect(c).not.toBeNull();
    expect(c!.cap).toBe(20);
    expect(entryFor(c!, { choice: "more trust" })).toEqual({ choice: "more trust" });
    expect(entryFor(c!, { choice: "free text" })).toBeNull();
    const cap = (declared.collections as Record<string, { cap?: number }>)["reach-picks"].cap;
    expect(cap).toBe(20);
  });
});
