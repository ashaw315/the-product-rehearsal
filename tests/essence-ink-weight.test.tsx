import { describe, it, expect, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// Sprint 5, PM-5-19: the Ink weight section on /essence/ink draws each homepage
// element as a bar of its ink value, heaviest first, beneath the ledger table.
// The metrics are mocked, so no database is needed.

vi.mock("@/lib/product-metrics", () => ({
  getAllMetrics: async () => ({
    sprintCount: 5,
    featureCount: 20,
    velocity: 2,
    engagement: 60,
    northStar: 30,
    testsPassing: 10,
  }),
}));

import InkLedger from "../app/essence/ink/page";

describe("the ink weight section (PM-5-19)", () => {
  it("opens the Ink weight section beneath the ledger without removing the table", async () => {
    const html = renderToStaticMarkup(await InkLedger());
    expect(html).toContain(">Ink weight</h2>");
    expect(html.indexOf('data-element="essence.ink.table"')).toBeLessThan(html.indexOf('data-element="essence.ink.weight"'));
    expect(html.match(/data-element="essence\.ink\.home-/g)).toHaveLength(7);
  });

  it("draws one bar per element, heaviest first, with the ink value as its width", async () => {
    const html = renderToStaticMarkup(await InkLedger());
    const section = html.slice(html.indexOf('data-element="essence.ink.weight"'));
    // growth 60/127, line 30/127, update 20/127, reach 10/127, reading and brand eras 5/127, card 2/127
    const order = [
      ["growth", "47.2%"],
      ["line", "23.6%"],
      ["update", "15.7%"],
      ["reach", "7.9%"],
      ["reading", "3.9%"],
      ["brand-eras", "3.9%"],
      ["card", "1.6%"],
    ] as const;
    let last = -1;
    for (const [slugPart, width] of order) {
      const at = section.indexOf(`essence.ink.weight.home-`);
      expect(at).toBeGreaterThan(-1);
      const bar = section.indexOf(`>`, section.indexOf(`data-element="essence.ink.weight.home-`) + 1);
      expect(bar).toBeGreaterThan(-1);
      const idx = section.indexOf(slugPart, last + 1);
      expect(idx).toBeGreaterThan(last);
      expect(section.slice(idx)).toContain(`width:${width}`);
      last = idx;
    }
  });

  it("has the main action Read ink weight", async () => {
    const html = renderToStaticMarkup(await InkLedger());
    expect(html).toContain(">Read ink weight</a>");
    expect(html.match(/data-action="main"/g)).toHaveLength(1);
  });
});
