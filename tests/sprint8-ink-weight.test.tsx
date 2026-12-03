import { describe, it, expect, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// PM-8-18: the Ink weight section on /essence/ink has one bar per homepage
// element, ordered heaviest first, and the ledger above it is unchanged. The
// metrics and store are mocked.

vi.mock("@/lib/product-metrics", () => ({
  getAllMetrics: () =>
    Promise.resolve({ sprintCount: 8, featureCount: 42, velocity: 3, engagement: 10, northStar: 99, testsPassing: 100 }),
}));
vi.mock("@/lib/store", () => ({ tally: () => Promise.resolve({ total: 0, choices: {} }) }));

import InkLedger from "../app/essence/ink/page";
import { HOME_ELEMENTS } from "../app/components/home-elements";

describe("PM-8-18: the ink weight section", () => {
  it("opens an Ink weight section after the ledger and keeps the ledger rows", async () => {
    const html = renderToStaticMarkup(await InkLedger());
    const ledger = html.indexOf('data-element="essence.ink.ledger"');
    const weight = html.indexOf('data-element="essence.ink.weight"');
    expect(weight).toBeGreaterThan(ledger);
    expect(html.match(/data-element="essence\.ink\.row\./g)).toHaveLength(HOME_ELEMENTS.length);
    expect(html).toContain("Ink weight");
  });

  it("orders the bars from heaviest to lightest, each sized by its ink", async () => {
    const html = renderToStaticMarkup(await InkLedger());
    const bars = [...html.matchAll(/data-ink="(\d+)"/g)].map((m) => Number(m[1]));
    expect(bars).toHaveLength(HOME_ELEMENTS.length);
    for (let i = 1; i < bars.length; i++) expect(bars[i - 1]).toBeGreaterThanOrEqual(bars[i]);
    expect(html).toContain('width:100.0%');
  });

  it("offers the Read ink weight action", async () => {
    const html = renderToStaticMarkup(await InkLedger());
    expect(html).toContain("Read ink weight");
  });
});
