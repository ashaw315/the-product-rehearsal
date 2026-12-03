import { describe, it, expect, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// PM-8-20: the Weight of color section beneath the existing key. Each colour and
// the stripe appears once, sized by its use, heaviest first. The store and the
// sprint count are mocked.

vi.mock("@/lib/store", () => ({ tally: () => Promise.resolve({ total: 0, choices: {} }) }));
vi.mock("@/lib/product-metrics", () => ({ getSprintCount: () => Promise.resolve(8) }));

import Colors from "../app/brand/colors/page";
import { COLOR_USE } from "../app/components/color-use";

describe("PM-8-20: the colour weight key", () => {
  it("opens the Weight of color section beneath the existing key", async () => {
    const html = renderToStaticMarkup(await Colors());
    const palette = html.indexOf('data-element="brand.colors.palette"');
    const weight = html.indexOf('data-element="brand.colors.weight"');
    expect(palette).toBeGreaterThan(-1);
    expect(weight).toBeGreaterThan(html.indexOf('data-element="brand.colors.stripe"'));
    expect(html).toContain("Weight of color");
  });

  it("lists each colour and stripe once, heaviest first, with widths in proportion to use", async () => {
    const html = renderToStaticMarkup(await Colors());
    const section = html.slice(html.indexOf('data-element="brand.colors.weight"'));
    const names = [...section.matchAll(/data-uses="(\d+)"/g)].map((m) => Number(m[1]));
    expect(names).toEqual([...COLOR_USE].map((c) => c.uses).sort((a, b) => b - a));
    expect(section).toContain("width:100.0%");
    expect(section).toContain("width:54.5%");
    expect(section).toContain("width:9.1%");
  });

  it("offers the Size the key action", async () => {
    const html = renderToStaticMarkup(await Colors());
    expect(html).toContain("Size the key");
  });
});
