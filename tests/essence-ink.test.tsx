import { describe, it, expect, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// PM-6-10: the ink and sizes ledger lists each homepage element once, with its
// ink value and type size. The metrics read is mocked.

vi.mock("@/lib/product-metrics", () => ({
  getAllMetrics: async () => ({ sprintCount: 6, featureCount: 3, velocity: 1, engagement: 2, northStar: 7, testsPassing: 100 }),
}));

import InkLedger from "../app/essence/ink/page";
import { HOME_ELEMENTS, inkValue } from "../app/essence/elements";

describe("the ink and sizes ledger", () => {
  it("lists at least six homepage elements, each with its ink value and type size", async () => {
    const html = renderToStaticMarkup(await InkLedger());
    expect(HOME_ELEMENTS.length).toBeGreaterThanOrEqual(6);
    const rows = html.match(/<li [^>]*data-element="essence\.ink\.[^"]+"/g) ?? [];
    expect(rows).toHaveLength(HOME_ELEMENTS.length);
    for (const e of HOME_ELEMENTS) {
      expect(html).toContain(`ink ${inkValue(e).toFixed(3)}`);
      expect(html).toContain(`size ${e.size}rem`);
    }
  });

  it("links to the type and weight ledger", async () => {
    const html = renderToStaticMarkup(await InkLedger());
    expect(html).toMatch(/<a [^>]*href="\/essence\/sizes"/);
  });

  it("derives ink values that share the page between them", () => {
    const total = HOME_ELEMENTS.reduce((sum, e) => sum + inkValue(e), 0);
    expect(Math.abs(total - 1)).toBeLessThan(0.02);
  });
});
