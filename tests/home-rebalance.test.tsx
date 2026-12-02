import { describe, it, expect, vi, beforeEach } from "vitest";
import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";

// The rebalance of the homepage: the Sprint 2 Growth card sits inside the page
// grid (no scale past 1, a small tilt), and the three stacked update cards
// share one vertical rhythm. The metric functions are mocked and the motion
// toolbox is replaced by plain wrappers.

const getSprintCount = vi.fn<() => Promise<number>>();
vi.mock("@/lib/product-metrics", () => ({
  getSprintCount: () => getSprintCount(),
  getNorthStar: async () => 0,
  getEngagement: async () => 0,
  getVelocity: async () => 0,
  getFeatureCount: async () => 0,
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

import Home from "../app/page";

async function render() {
  return renderToStaticMarkup(await Home());
}

describe("the homepage rebalance", () => {
  beforeEach(() => {
    getSprintCount.mockReset();
    getSprintCount.mockResolvedValue(3);
  });

  it("keeps the Sprint 2 Growth card inside the grid: no scale past 1 and a small tilt", async () => {
    // The Growth card's own rotation and scale are unchanged by the Sprint 3 rebalance.
    const html = await render();
    const start = html.indexOf('data-element="home.scaffold.growth"');
    const card = html.slice(start, start + 400);
    expect(card).toContain("transform:rotate(-0.5deg) scale(1)");
    expect(card).not.toContain("scale(1.05)");
    expect(card).toContain("max-width:100%");
  });

  it("spaces the three stacked update cards on one 2rem rhythm", async () => {
    const html = await render();
    const update = html.indexOf('data-element="home.scaffold.update"');
    const brand = html.indexOf('data-element="home.scaffold.brand"');
    const growth = html.indexOf('data-element="home.scaffold.growth"');
    expect(update).toBeGreaterThan(-1);
    expect(brand).toBeGreaterThan(update);
    expect(growth).toBeGreaterThan(brand);
    expect(html.slice(update, update + 120)).toContain("margin:0 0 2rem");
    expect(html.slice(brand, brand + 120)).toContain("margin:2rem 0");
    expect(html.slice(growth, growth + 120)).toContain("margin:2rem 0 0");
  });

  it("leaves the hero untouched", async () => {
    const html = await render();
    expect(html).toContain('data-element="home.line"');
    expect(html.indexOf('data-element="home.line"')).toBeLessThan(html.indexOf('data-element="home.scaffold"'));
  });
});
