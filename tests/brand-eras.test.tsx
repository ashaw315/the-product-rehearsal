import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// Sprint 5, PM-5-6: the Brand eras page lists the three restatements oldest
// first, each ten words long and beginning with its era name, and asks the
// day-one question. The counts come from the store, which is mocked here.

const tally = vi.fn<(name: string) => Promise<{ total: number; choices?: Record<string, number> }>>();
vi.mock("@/lib/store", () => ({ tally: (name: string) => tally(name) }));

import BrandEras from "../app/brand/eras/page";
import { RESTATEMENTS } from "../app/components/brand-eras";

describe("the Brand eras page (PM-5-6)", () => {
  beforeEach(() => {
    tally.mockReset();
    tally.mockResolvedValue({ total: 5, choices: { yes: 3, no: 2 } });
  });

  it("renders the three eras in order, oldest first", async () => {
    const html = renderToStaticMarkup(await BrandEras());
    const order = ["Atlas Keel", "Harbor Lantern", "Ember Compass"].map((n) => html.indexOf(`${n}</p>`));
    expect(order.every((i) => i >= 0)).toBe(true);
    expect(order[0]).toBeLessThan(order[1]);
    expect(order[1]).toBeLessThan(order[2]);
  });

  it("gives each statement exactly ten words, beginning with its era name", () => {
    expect(RESTATEMENTS.map((r) => r.name)).toEqual(["Atlas Keel", "Harbor Lantern", "Ember Compass"]);
    for (const r of RESTATEMENTS) {
      expect(r.statement.split(/\s+/)).toHaveLength(10);
      expect(r.statement.startsWith(r.name)).toBe(true);
    }
  });

  it("reads the day-one counts from the store on each render and shows them", async () => {
    const html = renderToStaticMarkup(await BrandEras());
    expect(tally).toHaveBeenCalledWith("day-one-answers");
    expect(html).toContain(">3</span>");
    expect(html).toContain(">2</span>");
    expect(html.match(/data-action="main"/g)).toHaveLength(2);
  });
});
