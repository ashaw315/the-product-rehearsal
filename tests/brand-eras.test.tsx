import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// PM-4-6: /brand/eras lists three restatements oldest first, each ten words
// long and beginning with its era name, and renders the stored day-one counts.
// The store is mocked; nothing reaches a database.

const tallyMock = vi.fn();
vi.mock("@/lib/store", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../lib/store")>()),
  tally: (name: string) => tallyMock(name),
}));

import BrandEras from "../app/brand/eras/page";
import { BRAND_ERAS } from "../app/brand/eras/eras";
import { collection } from "../lib/store";

describe("PM-4-6: the /brand/eras page", () => {
  beforeEach(() => {
    tallyMock.mockReset();
  });

  it("renders three eras in order, oldest first", () => {
    expect(BRAND_ERAS.map((e) => e.name)).toEqual(["Atlas Keel", "Harbor Lantern", "Ember Compass"]);
  });

  it("gives each statement exactly ten words, beginning with its era name", () => {
    for (const era of BRAND_ERAS) {
      expect(era.statement.split(/\s+/)).toHaveLength(10);
      expect(era.statement.startsWith(era.name)).toBe(true);
    }
  });

  it("renders the stored day-one counts on each server render", async () => {
    tallyMock.mockResolvedValue({ total: 5, choices: { yes: 3, no: 2 } });
    const html = renderToStaticMarkup(await BrandEras());
    expect(tallyMock).toHaveBeenCalledWith("day-one-answers");
    expect(html).toContain('data-element="brand.eras.vote.counts"');
    expect(html).toContain('Yes <span class="mono">3</span> · No <span class="mono">2</span>');
    expect(html.match(/data-action="main"/g)).toHaveLength(2);
  });

  it("lists the three restatements in the page, in order", async () => {
    tallyMock.mockResolvedValue({ total: 0, choices: { yes: 0, no: 0 } });
    const html = renderToStaticMarkup(await BrandEras());
    const positions = BRAND_ERAS.map((e) => html.indexOf(`>${e.statement}</p>`));
    positions.forEach((p) => expect(p).toBeGreaterThan(-1));
    expect([...positions].sort((a, b) => a - b)).toEqual(positions);
  });

  it("declares day-one-answers as two choices, yes and no, with no free text", () => {
    const c = collection("day-one-answers");
    expect(c?.kind).toBe("choice");
    expect(c?.choices).toEqual(["yes", "no"]);
  });
});
