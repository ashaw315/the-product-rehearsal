import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// Sprint 7, PM-7-10: /essence/ink is a ledger of the homepage's elements, each
// with its ink and type size, read in a component from getAllMetrics(). The
// homepage links to it. The metric functions and motion are mocked.

const getSprintCount = vi.fn<() => Promise<number>>();
const getAllMetrics = vi.fn();
vi.mock("@/lib/product-metrics", () => ({
  getSprintCount: () => getSprintCount(),
  getAllMetrics: () => getAllMetrics(),
}));
vi.mock("../design/motion", () => import("./helpers/motion-stub"));

import EssenceInk from "../app/essence/ink/page";
import Home from "../app/page";

describe("/essence/ink", () => {
  beforeEach(() => {
    getSprintCount.mockReset();
    getSprintCount.mockResolvedValue(7);
    getAllMetrics.mockReset();
    getAllMetrics.mockResolvedValue({ sprintCount: 7, featureCount: 20, velocity: 3, engagement: 10, northStar: 160, testsPassing: 100 });
  });

  it("lists each homepage element once, with its ink and type size, at least six rows", async () => {
    const html = renderToStaticMarkup(await EssenceInk());
    const rows = html.match(/data-element="essence\.ink\.ledger\.row"/g) ?? [];
    expect(rows.length).toBeGreaterThanOrEqual(6);
    for (const id of ["home.line", "home.scaffold", "home.begin.box", "home.begin.reading", "home.reach", "home.brand-eras"]) {
      expect(html.match(new RegExp(`\\(${id.replace(/\./g, "\\.")}\\)`, "g"))).toHaveLength(1);
    }
    expect(html).toContain("0.180");
    expect(html).toContain("read at sprint 7");
    expect(getAllMetrics).toHaveBeenCalled();
  });

  it("shares of ink add up to the whole page", async () => {
    const { HOME_ELEMENTS } = await import("../app/essence/ink/ledger");
    const total = HOME_ELEMENTS.reduce((sum, e) => sum + e.ink, 0);
    expect(total).toBeCloseTo(1, 5);
  });

  it("is linked from the homepage", async () => {
    const html = renderToStaticMarkup(await Home());
    expect(html).toMatch(/<a[^>]*href="\/essence\/ink"[^>]*>Ink and sizes<\/a>/);
  });
});
