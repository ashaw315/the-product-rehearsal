import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import declared from "../app/collections.json";

// Sprint 7, PM-7-15: /reach/sizes lists each page once, sorted from the most
// visited, with row widths proportional to visits, the largest at 100 percent.
// The total is read from getEngagement(). The store and metrics are mocked.

const tally = vi.fn();
const getEngagement = vi.fn<() => Promise<number>>();
vi.mock("@/lib/store", () => ({ tally: (...args: unknown[]) => tally(...args) }));
vi.mock("@/lib/product-metrics", () => ({ getEngagement: () => getEngagement() }));
vi.mock("../design/motion", () => import("./helpers/motion-stub"));

import ReachSizes from "../app/reach/sizes/page";

function rowWidths(html: string, element: string): number[] {
  return [...html.matchAll(new RegExp(`data-element="${element}\\.bar" data-width="(\\d+)"`, "g"))].map((m) => Number(m[1]));
}

describe("/reach/sizes", () => {
  beforeEach(() => {
    tally.mockReset();
    getEngagement.mockReset();
    tally.mockResolvedValue({ total: 25, choices: { "/": 10, "/begin": 5, "/reach/sizes": 10 } });
    getEngagement.mockResolvedValue(25);
  });

  it("lists every page once, largest visit count first", async () => {
    const html = renderToStaticMarkup(await ReachSizes());
    expect(html.match(/data-element="reach\.sizes\.rows\.row"/g)).toHaveLength(11);
    // "/" and "/reach/sizes" tie at ten visits; the tie keeps the page order.
    const order = ["/", "/reach/sizes", "/begin"].map((p) => html.indexOf(`>${p}</span>`));
    expect(order.every((i) => i > -1)).toBe(true);
    expect(order[0]).toBeLessThan(order[1]);
    expect(order[1]).toBeLessThan(order[2]);
  });

  it("sizes each row to its visits, with the largest at 100 percent", async () => {
    const html = renderToStaticMarkup(await ReachSizes());
    expect(rowWidths(html, "reach.sizes.rows")).toEqual([100, 100, 50, 0, 0, 0, 0, 0, 0, 0, 0]);
  });

  it("shows the total from getEngagement() and the Count this visit action", async () => {
    const html = renderToStaticMarkup(await ReachSizes());
    expect(getEngagement).toHaveBeenCalled();
    expect(html).toContain("Total visits: 25");
    expect(html).toMatch(/data-action="main"[^>]*>Count this visit</);
  });

  it("declares reach-visits as counts only, capped at fifty entries", () => {
    const c = (declared.collections as Record<string, { kind: string; cap?: number }>)["reach-visits"];
    expect(c.kind).toBe("choice");
    expect(c.cap).toBe(50);
  });
});
