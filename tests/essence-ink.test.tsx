import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// PM-4-11: /essence/ink lists each homepage element once, with its ink and its
// type size. The metrics are mocked; nothing is written to lib/.

const getAllMetrics = vi.fn();
vi.mock("@/lib/product-metrics", () => ({ getAllMetrics: () => getAllMetrics() }));

import InkLedger from "../app/essence/ink/page";
import { HOME_ELEMENTS, SIZES, inkOf } from "../app/essence/ink/elements";

describe("PM-4-11: the ink and sizes ledger", () => {
  beforeEach(() => {
    getAllMetrics.mockReset().mockResolvedValue({ sprintCount: 4, northStar: 20, velocity: 1, engagement: 2, featureCount: 3, testsPassing: 100 });
  });

  it("lists at least six homepage elements, each once", async () => {
    const html = renderToStaticMarkup(await InkLedger());
    const rows = html.match(/data-element="essence\.ink\.row\./g) ?? [];
    expect(rows.length).toBeGreaterThanOrEqual(6);
    expect(rows).toHaveLength(HOME_ELEMENTS.length);
    const ids = HOME_ELEMENTS.map((e) => e.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("shows each element's ink value and type size", async () => {
    const html = renderToStaticMarkup(await InkLedger());
    for (const el of HOME_ELEMENTS) {
      expect(html).toContain(`>${el.id}</span>`);
      expect(html).toContain(`ink <span class="mono">${inkOf(el.text)}</span>`);
      expect(html).toContain(`size <span class="mono">${SIZES[el.size]}</span>`);
    }
  });

  it("reads the metrics it reports from getAllMetrics", async () => {
    const html = renderToStaticMarkup(await InkLedger());
    expect(getAllMetrics).toHaveBeenCalled();
    expect(html).toContain("Measured at sprint 4 · north star 20");
  });

  it("links to the type and weight ledger", async () => {
    const html = renderToStaticMarkup(await InkLedger());
    expect(html).toMatch(/<a[^>]*href="\/essence\/sizes"/);
  });
});
