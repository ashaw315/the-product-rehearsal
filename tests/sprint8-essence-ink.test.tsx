import { describe, it, expect, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// PM-8-10: /essence/ink lists each homepage element once, with its ink and type
// size, and the homepage footer links to it. The metrics are mocked.

vi.mock("@/lib/product-metrics", () => ({
  getAllMetrics: () =>
    Promise.resolve({ sprintCount: 8, featureCount: 42, velocity: 3, engagement: 10, northStar: 99, testsPassing: 100 }),
}));

import InkLedger from "../app/essence/ink/page";
import { HOME_ELEMENTS } from "../app/components/home-elements";

describe("PM-8-10: the ink and sizes ledger", () => {
  it("lists at least six homepage elements, each once, with ink and type size", async () => {
    const full = renderToStaticMarkup(await InkLedger());
    // The Ink weight section (PM-8-18) lists the same elements, so the once-only
    // check is made on the ledger above it.
    const html = full.slice(0, full.indexOf('data-element="essence.ink.weight"'));
    expect(HOME_ELEMENTS.length).toBeGreaterThanOrEqual(6);
    for (const el of HOME_ELEMENTS) {
      expect(html.split(`>${el.name}<`)).toHaveLength(2);
      expect(html).toContain(el.size);
    }
    expect(html.match(/data-element="essence\.ink\.row\./g)).toHaveLength(HOME_ELEMENTS.length);
  });

  it("reads the sprint and feature counts from getAllMetrics", async () => {
    const html = renderToStaticMarkup(await InkLedger());
    expect(html).toContain("Sprint 8 · 42 features");
  });

  it("is linked from the homepage footer", async () => {
    vi.resetModules();
    const { default: Home } = await import("../app/page");
    const html = renderToStaticMarkup(await Home());
    expect(html.slice(html.indexOf('data-element="home.footer"'))).toContain('href="/essence/ink"');
  });
});
