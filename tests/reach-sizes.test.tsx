import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// PM-6-15: the reach sizes page lists every product page once, sorted by visits,
// with widths proportional to visits. The store and the engagement read are mocked.

const tally = vi.fn();
const getEngagement = vi.fn();
vi.mock("@/lib/store", () => ({ tally: (...args: unknown[]) => tally(...args) }));
vi.mock("@/lib/product-metrics", () => ({ getEngagement: () => getEngagement() }));

import ReachSizes from "../app/reach/sizes/page";
import { PRODUCT_PAGES } from "../app/reach/pages";
import declared from "../app/collections.json";

describe("the reach sizes page", () => {
  beforeEach(() => {
    tally.mockReset();
    getEngagement.mockReset();
    tally.mockResolvedValue({ total: 35, choices: { "/reach": 20, "/": 10, "/begin": 5 } });
    getEngagement.mockResolvedValue(123);
  });

  it("lists every product page once, sorted from most visits to fewest", async () => {
    const html = renderToStaticMarkup(await ReachSizes());
    const rows = [...html.matchAll(/data-bar="([^"]+)"/g)].map((m) => m[1]);
    expect(rows).toHaveLength(PRODUCT_PAGES.length);
    expect(new Set(rows).size).toBe(PRODUCT_PAGES.length);
    expect(rows.slice(0, 3)).toEqual(["/reach", "/", "/begin"]);
  });

  it("sets each row's width in proportion, with the largest at 100 percent", async () => {
    const html = renderToStaticMarkup(await ReachSizes());
    const widths = Object.fromEntries(
      [...html.matchAll(/data-bar="([^"]+)"[\s\S]*?data-width="([\d.]+)"/g)].map((m) => [m[1], Number(m[2])]),
    );
    expect(widths["/reach"]).toBe(100);
    expect(widths["/"]).toBe(50);
    expect(widths["/begin"]).toBe(25);
    expect(widths["/brand/eras"]).toBe(0);
  });

  it("shows the total read from getEngagement()", async () => {
    const html = renderToStaticMarkup(await ReachSizes());
    expect(getEngagement).toHaveBeenCalled();
    expect(html).toContain('data-element="reach.sizes.total">123</span>');
    expect(html).toContain("Count this visit");
  });

  it("declares reach-visits with the product pages and a cap of fifty entries", () => {
    const c = (declared.collections as Record<string, { kind: string; choices?: string[]; cap?: number }>)["reach-visits"];
    expect(c.kind).toBe("choice");
    expect(c.choices).toEqual(PRODUCT_PAGES);
    expect(c.cap).toBe(50);
  });
});
