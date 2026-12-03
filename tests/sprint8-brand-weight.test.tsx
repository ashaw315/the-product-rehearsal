import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// PM-8-16: /brand/weight sizes each design era by the sprints it holds, largest
// first, with the day-one vote as the first entry. The metrics and store are mocked.

const tally = vi.fn();
vi.mock("@/lib/store", () => ({ tally: (...args: unknown[]) => tally(...args) }));
vi.mock("@/lib/product-metrics", () => ({ getSprintCount: () => Promise.resolve(8) }));

import Weight from "../app/brand/weight/page";

describe("PM-8-16: the brand weight page", () => {
  beforeEach(() => {
    tally.mockReset().mockResolvedValue({ total: 3, choices: { yes: 2, no: 1 } });
  });

  it("shows the day-one vote first, then the eras largest first", async () => {
    const html = renderToStaticMarkup(await Weight());
    const dayOne = html.indexOf('data-element="brand.weight.day-one"');
    const cards = [...html.matchAll(/data-element="brand.weight.card" data-era="([^"]+)"/g)].map((m) => m[1]);
    expect(dayOne).toBeGreaterThan(-1);
    expect(html.indexOf('data-element="brand.weight.card"')).toBeGreaterThan(dayOne);
    // Eight sprints: Foundation holds sprints 1 to 4 and Refinement holds 5 to 8.
    expect(cards.slice(0, 2)).toEqual(["Foundation", "Refinement"]);
    expect(cards).toHaveLength(13);
  });

  it("sets each era label box to the full column width, so the labels stack without overlapping", async () => {
    const html = renderToStaticMarkup(await Weight());
    const cardStyles = html.match(/data-element="brand.weight.card"[^>]*style="[^"]*"/g) ?? [];
    expect(cardStyles).toHaveLength(13);
    for (const style of cardStyles) {
      expect(style).toMatch(/width:100%/);
    }
  });

  it("offers the Size this era action, a single pick", async () => {
    const html = renderToStaticMarkup(await Weight());
    expect(html).toContain("Size this era");
    expect(html.match(/aria-pressed=/g)).toHaveLength(13);
  });
});
