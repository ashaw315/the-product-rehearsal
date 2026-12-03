import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// PM-8-15: /reach/sizes lists each product page once, sorted by visits, with the
// largest row at 100% width. Visits come from the page-visits collection and the
// total from getEngagement(). The store and metrics are mocked.

const tally = vi.fn();
vi.mock("@/lib/store", () => ({ tally: (...args: unknown[]) => tally(...args) }));
vi.mock("@/lib/product-metrics", () => ({ getEngagement: () => Promise.resolve(90) }));

import Sizes from "../app/reach/sizes/page";
import { PRODUCT_PAGES } from "../app/components/product-pages";

describe("PM-8-15: the reach sizes page", () => {
  beforeEach(() => {
    tally.mockReset().mockResolvedValue({
      total: 60,
      choices: { "/reach": 40, "/": 20, "/begin": 0 },
    });
  });

  it("lists each product page once, sorted from most visits to fewest", async () => {
    const html = renderToStaticMarkup(await Sizes());
    const pages = [...html.matchAll(/data-page="([^"]+)"/g)].map((m) => m[1]);
    expect(pages).toHaveLength(PRODUCT_PAGES.length);
    expect(new Set(pages).size).toBe(PRODUCT_PAGES.length);
    expect(pages.slice(0, 2)).toEqual(["/reach", "/"]);
  });

  it("sets widths in proportion to visits, with the largest row at 100 percent", async () => {
    const html = renderToStaticMarkup(await Sizes());
    expect(html).toContain('data-width="100.0%"');
    expect(html).toContain('data-width="50.0%"');
    expect(html).toContain('data-width="0.0%"');
  });

  it("shows the total from getEngagement and the Count this visit action", async () => {
    const html = renderToStaticMarkup(await Sizes());
    expect(html).toContain("Total visits: 90");
    expect(html).toContain("Count this visit");
    expect(html.match(/data-action="main"/g)).toHaveLength(1);
  });
});
