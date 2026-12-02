import { describe, it, expect, vi, beforeEach } from "vitest";
import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";

// Sprint 3, PM-3-6: Brand's update is set over the foundation card on the
// homepage, labelled Update · Sprint 3 · Brand, with the ink figure 0.245 and
// the reach figure 0.253 stated in full. The original card stays beneath it,
// marked deprecated in Sprint 3. The metric functions are mocked and the motion
// toolbox is replaced by plain wrappers, so nothing needs a browser or a database.

const getSprintCount = vi.fn<() => Promise<number>>();
vi.mock("@/lib/product-metrics", () => ({
  getSprintCount: () => getSprintCount(),
  getNorthStar: () => Promise.resolve(0),
  getEngagement: () => Promise.resolve(0),
  getVelocity: () => Promise.resolve(0),
  getFeatureCount: () => Promise.resolve(0),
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

const render = async () => renderToStaticMarkup(await Home());

function brandCard(html: string): string {
  const start = html.indexOf('data-element="home.scaffold.brand"');
  return html.slice(start, html.indexOf('data-element="home.scaffold.growth"'));
}

describe("Brand's update over the foundation card (PM-3-6)", () => {
  beforeEach(() => {
    getSprintCount.mockReset().mockResolvedValue(3);
  });

  it("is labelled as Brand's update for Sprint 3", async () => {
    expect(await render()).toContain("Update · Sprint 3 · Brand");
  });

  it("states the ink figure 0.245 and the reach figure 0.253 in the card", async () => {
    const card = brandCard(await render());
    expect(card).toContain("the ink figure of 0.245");
    expect(card).toContain("the reach figure of 0.253");
  });

  it("is placed over the foundation card, which stays beneath it and is marked deprecated in Sprint 3", async () => {
    const html = await render();
    const brand = html.indexOf('data-element="home.scaffold.brand"');
    const growth = html.indexOf('data-element="home.scaffold.growth"');
    const band = html.indexOf("Deprecated in Sprint 3");
    expect(brand).toBeGreaterThan(-1);
    expect(growth).toBeGreaterThan(brand);
    expect(band).toBeGreaterThan(growth);
    expect(html).toContain("Updated in Sprint 2 by Growth");
  });

  it("does not tilt, as its own text says, and keeps the scale the design director set", async () => {
    const card = brandCard(await render());
    expect(card).toContain("transform:rotate(0deg) scale(0.95)");
    expect(card).not.toContain("rotate(-1.2deg)");
    expect(card).toContain("transform-origin:left top");
  });

  it("keeps the earlier updates and marks in place", async () => {
    const html = await render();
    expect(html).toContain('data-element="home.scaffold.update"');
    expect(html).toContain("Update · Sprint 1 · Essence");
    expect(html).toContain("Deprecated in Sprint 2");
    expect(html).toContain("Deprecated in Sprint 1");
  });
});
