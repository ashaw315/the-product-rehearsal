import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// PM-8-6: /brand/eras renders the three eras in order, each statement is ten
// words and begins with its era name, and the vote shows the stored counts.

const tally = vi.fn();
vi.mock("@/lib/store", () => ({ tally: (...args: unknown[]) => tally(...args) }));

import BrandEras from "../app/brand/eras/page";
import { BRAND_ERAS, wordsOf } from "../app/components/eras";

describe("PM-8-6: the brand eras page and its day-one vote", () => {
  beforeEach(() => {
    tally.mockReset().mockResolvedValue({ total: 7, choices: { yes: 5, no: 2 } });
  });

  it("lists the three eras oldest first", async () => {
    const html = renderToStaticMarkup(await BrandEras());
    const order = ["Atlas Keel", "Harbor Lantern", "Ember Compass"].map((n) => html.indexOf(`>${n}<`));
    expect(order.every((i) => i > -1)).toBe(true);
    expect(order[0]).toBeLessThan(order[1]);
    expect(order[1]).toBeLessThan(order[2]);
  });

  it("gives each statement exactly ten words, beginning with its era name", () => {
    for (const era of BRAND_ERAS) {
      expect(era.statement.trim().split(/\s+/)).toHaveLength(10);
      expect(era.statement.startsWith(era.name)).toBe(true);
      expect(wordsOf(era.statement)).toHaveLength(10);
    }
  });

  it("asks the day-one question and shows the stored yes and no counts", async () => {
    const html = renderToStaticMarkup(await BrandEras());
    expect(tally).toHaveBeenCalledWith("day-one-answers");
    expect(html).toContain("Is this still the product it was on its first day?");
    expect(html).toContain(">5<");
    expect(html).toContain(">2<");
    expect(html.match(/data-action="main"/g)).toHaveLength(2);
  });
});
