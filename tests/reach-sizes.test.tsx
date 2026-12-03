import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import declared from "../app/collections.json";

// Sprint 5, PM-5-16: /reach/sizes lists every product page as a row, widest for
// the most visits. The store and the metrics are mocked.

const tally = vi.fn<(name: string) => Promise<{ total: number; choices?: Record<string, number> }>>();
vi.mock("@/lib/store", () => ({ tally: (name: string) => tally(name) }));
vi.mock("@/lib/product-metrics", () => ({ getEngagement: async () => 77 }));

import ReachSizes from "../app/reach/sizes/page";
import Reach from "../app/reach/page";
import { PRODUCT_PAGES } from "../app/components/product-pages";

describe("the reach sizes page (PM-5-16)", () => {
  beforeEach(() => {
    tally.mockReset();
    tally.mockResolvedValue({
      total: 16,
      choices: { "/": 0, "/begin": 10, "/reach": 5, "/brand/eras": 1 },
    });
  });

  it("sorts the rows from the most visited to the least, each page once", async () => {
    const html = renderToStaticMarkup(await ReachSizes());
    const order = ["/begin", "/reach", "/brand/eras", "/"].map((p) => html.indexOf(`>${p}</p>`));
    expect(order.every((i) => i >= 0)).toBe(true);
    expect(order[0]).toBeLessThan(order[1]);
    expect(order[1]).toBeLessThan(order[2]);
    expect(order[2]).toBeLessThan(order[3]);
    expect(html.match(/data-element="reach\.sizes\.row\./g)).toHaveLength(PRODUCT_PAGES.length);
  });

  it("gives the most visited row full width and the others proportional widths", async () => {
    const html = renderToStaticMarkup(await ReachSizes());
    const rowFor = (slug: string) => html.slice(html.indexOf(`data-element="reach.sizes.row.${slug}"`));
    expect(rowFor("begin")).toContain("width:100%");
    expect(rowFor("reach")).toContain("width:50%");
    expect(rowFor("brand-eras")).toContain("width:10%");
    expect(rowFor("home")).toContain("width:0%");
  });

  it("shows the total from getEngagement and the main action", async () => {
    const html = renderToStaticMarkup(await ReachSizes());
    expect(html).toContain("Total visits: 77");
    expect(html.match(/data-action="main"/g)).toHaveLength(1);
    expect(html).toContain(">Count this visit</button>");
  });

  it("keeps the page-visits declaration in step with the product pages", () => {
    const choices = (declared as { collections: Record<string, { choices?: string[]; cap?: number }> }).collections[
      "page-visits"
    ];
    expect(choices.choices).toEqual(PRODUCT_PAGES);
    expect(choices.cap).toBe(50);
  });

  it("is linked from the Reach page", async () => {
    const html = renderToStaticMarkup(await Reach());
    expect(html).toContain('href="/reach/sizes"');
  });
});
