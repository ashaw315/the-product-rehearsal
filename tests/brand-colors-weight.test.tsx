import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// Sprint 7, PM-7-20: /brand/colors gains a Weight of color section beneath the
// existing key. Each color and stripe appears once, sized by its share and
// ordered heaviest first, and the key itself is unchanged. The metric function
// and motion are mocked.

const getSprintCount = vi.fn<() => Promise<number>>();
vi.mock("@/lib/product-metrics", () => ({ getSprintCount: () => getSprintCount() }));
vi.mock("../design/motion", () => import("./helpers/motion-stub"));

import BrandColors from "../app/brand/colors/page";

describe("the Weight of color section", () => {
  beforeEach(() => {
    getSprintCount.mockReset();
    getSprintCount.mockResolvedValue(7);
  });

  it("opens beneath the existing key and leaves the key's swatches unchanged", async () => {
    const html = renderToStaticMarkup(await BrandColors());
    expect(html).toContain("Weight of color");
    expect(html.indexOf('data-element="brand.colors.palette"')).toBeLessThan(html.indexOf('data-element="brand.colors.weight"'));
    expect(html.match(/data-element="brand\.colors\.swatch"/g)).toHaveLength(4);
    expect(html.match(/>Copy value<\/button>/g)).toHaveLength(4);
  });

  it("orders each color and stripe once, heaviest first, with widths from their shares", async () => {
    const html = renderToStaticMarkup(await BrandColors());
    const section = html.slice(html.indexOf('data-element="brand.colors.weight"'));
    expect(section.match(/data-element="brand\.colors\.weight\.rows\.row"/g)).toHaveLength(7);
    const widths = [...section.matchAll(/data-element="brand\.colors\.weight\.rows\.bar" data-width="(\d+)"/g)].map((m) => Number(m[1]));
    expect(widths[0]).toBe(100);
    expect([...widths].sort((a, b) => b - a)).toEqual(widths);
    expect(section.indexOf(">ground</span>")).toBeLessThan(section.indexOf(">ink</span>"));
  });

  it("has the Size the key action", async () => {
    const html = renderToStaticMarkup(await BrandColors());
    expect(html).toMatch(/data-action="main"[^>]*>Size the key</);
  });
});
