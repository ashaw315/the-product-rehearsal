import { describe, it, expect, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// PM-6-18: the Ink weight section on /essence/ink. Bars run from heaviest to
// lightest and each is as wide as its element's ink value. The metrics read is mocked.

vi.mock("@/lib/product-metrics", () => ({
  getAllMetrics: async () => ({ sprintCount: 6, featureCount: 3, velocity: 1, engagement: 2, northStar: 7, testsPassing: 100 }),
}));

import InkLedger from "../app/essence/ink/page";
import { HOME_ELEMENTS, inkValue } from "../app/essence/elements";

describe("the ink weight section", () => {
  it("opens below the ledger without moving the existing rows", async () => {
    const html = renderToStaticMarkup(await InkLedger());
    const ledger = html.indexOf('data-element="essence.ink"');
    const weight = html.indexOf('data-element="essence.ink.weight"');
    expect(weight).toBeGreaterThan(html.indexOf('data-element="essence.ink.home-line"'));
    expect(html.slice(ledger, weight)).toContain("Ink and sizes");
    expect(html).toContain("Ink weight</h2>");
  });

  it("orders the bars from heaviest to lightest, each as wide as its ink value", async () => {
    const html = renderToStaticMarkup(await InkLedger());
    const bars = [...html.matchAll(/data-bar="([^"]+)" data-width="([\d.]+)"/g)].map((m) => [m[1], Number(m[2])] as const);
    expect(bars).toHaveLength(HOME_ELEMENTS.length);
    const widths = bars.map(([, w]) => w);
    expect([...widths].sort((a, b) => b - a)).toEqual(widths);
    for (const e of HOME_ELEMENTS) {
      const bar = bars.find(([id]) => id === e.id);
      expect(bar?.[1]).toBeCloseTo(inkValue(e) * 100, 5);
    }
  });

  it("has a main action labelled Read ink weight", async () => {
    const html = renderToStaticMarkup(await InkLedger());
    expect(html).toMatch(/data-action="main"[^>]*>Read ink weight</);
  });
});
