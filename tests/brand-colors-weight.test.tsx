import { describe, it, expect, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { join } from "node:path";

// Sprint 5, PM-5-21: the Weight of color section opens beneath the existing key,
// with each colour and the stripe as a band sized by its use, heaviest first. The
// use counts are read from the product's own source, so the test reads them the
// same way and checks the order and widths against them.

vi.mock("@/lib/product-metrics", () => ({ getSprintCount: async () => 5 }));

import Colors from "../app/brand/colors/page";
import { colorUses } from "../app/components/ColorWeight";

describe("the weight of colour section (PM-5-21)", () => {
  it("opens beneath the existing key, which is not moved", async () => {
    const html = renderToStaticMarkup(await Colors());
    expect(html).toContain(">Weight of color</h2>");
    expect(html.indexOf('data-element="brand.colors.list"')).toBeLessThan(
      html.indexOf('data-element="brand.colors.weight"'),
    );
  });

  it("lists each colour and the stripe once, heaviest first, with widths relative to the heaviest", async () => {
    const html = renderToStaticMarkup(await Colors());
    const uses = colorUses(join(process.cwd(), "app"));
    const names = ["ground", "ink", "accent", "second", "stripe"] as const;
    const ordered = [...names].sort((a, b) => uses[b] - uses[a]);
    const largest = Math.max(1, ...names.map((n) => uses[n]));
    const section = html.slice(html.indexOf('data-element="brand.colors.weight"'));

    let last = -1;
    for (const name of ordered) {
      expect(section.split(`data-element="brand.colors.weight.${name}"`)).toHaveLength(2);
      const at = section.indexOf(`data-element="brand.colors.weight.${name}"`);
      expect(at).toBeGreaterThan(last);
      last = at;
      const pct = Math.round((uses[name] / largest) * 1000) / 10;
      expect(section.slice(at)).toContain(`width:${pct}%`);
    }
  });

  it("has the Size the key action beneath the section", async () => {
    const html = renderToStaticMarkup(await Colors());
    expect(html).toContain(">Size the key</a>");
  });
});
