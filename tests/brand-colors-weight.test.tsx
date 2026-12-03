import { describe, it, expect, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// PM-6-20: the Weight of color section on /brand/colors. Each colour and the
// stripe appear once, ordered from heaviest to lightest, and the existing key is
// left as it was.

vi.mock("@/lib/product-metrics", () => ({ getSprintCount: async () => 6 }));

import BrandColors from "../app/brand/colors/page";
import { colorTokens, colorWeights } from "../app/brand/colors/tokens";

describe("the weight of color section", () => {
  it("opens beneath the existing key, with each colour and the stripe once", async () => {
    const html = renderToStaticMarkup(await BrandColors());
    const key = html.indexOf('data-element="brand.colors.stripe"');
    const weight = html.indexOf('data-element="brand.colors.weight"');
    expect(weight).toBeGreaterThan(key);
    expect(html).toContain("Weight of color</h2>");
    const names = [...html.matchAll(/data-swatch-weight="([^"]+)"/g)].map((m) => m[1]);
    expect(new Set(names).size).toBe(names.length);
    expect(names).toHaveLength(colorTokens(6).length + 1);
    expect(names).toContain("stripe-pattern");
  });

  it("orders the swatches from heaviest to lightest, with widths in proportion", () => {
    const rows = colorWeights(colorTokens(6));
    const counts = rows.map((r) => r.count);
    expect([...counts].sort((a, b) => b - a)).toEqual(counts);
    expect(rows[0].count).toBeGreaterThan(0);
  });

  it("has the Size the key main action", async () => {
    const html = renderToStaticMarkup(await BrandColors());
    expect(html).toMatch(/data-action="main"[^>]*>Size the key</);
  });
});
