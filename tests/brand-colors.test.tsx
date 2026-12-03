import { describe, it, expect, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// PM-6-9: the colour and stripe key lists every colour token with its name and
// value, and states the stripe. The metric read is mocked.

vi.mock("@/lib/product-metrics", () => ({ getSprintCount: async () => 6 }));

import BrandColors from "../app/brand/colors/page";
import { colorTokens } from "../app/brand/colors/tokens";
import { eraForSprint } from "../design/eras";

describe("the colour and stripe key", () => {
  it("lists every palette token with its name and value", async () => {
    const tokens = colorTokens(6);
    expect(tokens.length).toBeGreaterThanOrEqual(4);
    const html = renderToStaticMarkup(await BrandColors());
    const era = eraForSprint(6);
    expect(html).toContain('data-swatch="era-ground"');
    expect(html).toContain(`data-value="${era.palette.ground}"`);
    expect(html).toContain(`data-value="${era.palette.accent}"`);
    for (const t of tokens) {
      expect(html).toContain(`data-swatch="${t.name}" data-value="${t.value}"`);
    }
  });

  it("describes the stripe and labels its rhythm", async () => {
    const html = renderToStaticMarkup(await BrandColors());
    expect(html).toContain("Stripe</h2>");
    expect(html).toContain("ten pixels each");
    expect(html).toContain("Copy value");
  });
});
