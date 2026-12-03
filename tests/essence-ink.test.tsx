import { describe, it, expect, vi } from "vitest";
import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";

// Sprint 5, PM-5-10: the ink ledger at /essence/ink lists each homepage element
// once with its ink value and type size, derived from getAllMetrics(). The metrics
// are mocked, so no database is needed.

const metrics = {
  sprintCount: 5,
  featureCount: 20,
  velocity: 2,
  engagement: 60,
  northStar: 30,
  testsPassing: 10,
};
vi.mock("@/lib/product-metrics", () => ({
  getSprintCount: async () => 5,
  getAllMetrics: async () => metrics,
  getNorthStar: async () => 30,
  getEngagement: async () => 60,
  getVelocity: async () => 2,
  getFeatureCount: async () => 20,
}));

vi.mock("../design/motion", () => {
  function Pass({ children }: { children?: ReactNode }) {
    return <div>{children}</div>;
  }
  function Scene({ children, className }: { children?: ReactNode; className?: string }) {
    return <section className={className}>{children}</section>;
  }
  return {
    MotionRoot: Pass,
    useMotion: () => ({}),
    Scene,
    Pin: Pass,
    Layer: Pass,
    Reveal: Pass,
    SplitText: Pass,
    ScrollColor: Pass,
  };
});

import InkLedger from "../app/essence/ink/page";
import Home from "../app/page";
import { HOMEPAGE_ELEMENTS, ledgerRows } from "../app/components/ink-ledger";

describe("the ink and sizes ledger (PM-5-10)", () => {
  it("lists at least six homepage elements, each once, with ink and type size", async () => {
    const html = renderToStaticMarkup(await InkLedger());
    expect(HOMEPAGE_ELEMENTS.length).toBeGreaterThanOrEqual(6);
    for (const e of HOMEPAGE_ELEMENTS) {
      expect(html.split(`>${e.id}</span>`)).toHaveLength(2);
      expect(html).toContain(e.size);
    }
    expect(html.match(/data-element="essence\.ink\.home-/g)).toHaveLength(HOMEPAGE_ELEMENTS.length);
  });

  it("derives each ink value as a share of the metrics total", () => {
    const rows = ledgerRows(metrics);
    const total = Object.values(metrics).reduce((a, b) => a + b, 0);
    const line = rows.find((r) => r.id === "home.line");
    expect(line?.ink).toBeCloseTo(metrics.northStar / total);
    expect(line?.inkText).toBe(`${((metrics.northStar / total) * 100).toFixed(1)}%`);
  });

  it("is linked from the homepage footer", async () => {
    const html = renderToStaticMarkup(await Home());
    const footer = html.slice(html.indexOf('data-element="home.footer"'));
    expect(footer).toContain('href="/essence/ink"');
  });
});
