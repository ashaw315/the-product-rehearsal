import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// PM-6-6: the Brand eras page lists the three restatements oldest first, each
// exactly ten words and opening with its name, and shows the day-one counts
// read from the store on each render.

const tally = vi.fn();
vi.mock("@/lib/store", () => ({ tally: (...args: unknown[]) => tally(...args) }));

import BrandEras from "../app/brand/eras/page";
import { BRAND_ERAS } from "../app/brand/eras-data";
import declared from "../app/collections.json";

describe("the brand eras page", () => {
  beforeEach(() => {
    tally.mockReset();
    tally.mockResolvedValue({ total: 7, choices: { yes: 4, no: 3 } });
  });

  it("renders the three eras in order: Atlas Keel, Harbor Lantern, Ember Compass", async () => {
    const html = renderToStaticMarkup(await BrandEras());
    const at = ["Atlas Keel", "Harbor Lantern", "Ember Compass"].map((n) => html.indexOf(`>${n}<`));
    expect(at.every((i) => i > -1)).toBe(true);
    expect([...at].sort((a, b) => a - b)).toEqual(at);
    expect(BRAND_ERAS.map((e) => e.name)).toEqual(["Atlas Keel", "Harbor Lantern", "Ember Compass"]);
  });

  it("gives each statement ten words, beginning with its era name", () => {
    for (const era of BRAND_ERAS) {
      const words = era.statement.trim().split(/\s+/);
      expect(words).toHaveLength(10);
      expect(era.statement.startsWith(era.name)).toBe(true);
    }
  });

  it("reads the day-one counts from the store on each render and shows them", async () => {
    const html = renderToStaticMarkup(await BrandEras());
    expect(tally).toHaveBeenCalledWith("day-one-answers");
    expect(html).toContain("Yes: <span class=\"mono\">4</span>");
    expect(html).toContain("No: <span class=\"mono\">3</span>");
    expect(html).toContain('data-action="main"');
  });

  it("keeps day-one-answers to two choices, yes and no, with no free text", () => {
    const c = (declared.collections as Record<string, { kind: string; choices?: string[] }>)["day-one-answers"];
    expect(c).toEqual({ kind: "choice", label: expect.any(String), choices: ["yes", "no"] });
  });
});
