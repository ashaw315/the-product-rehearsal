import { describe, it, expect, vi, beforeEach } from "vitest";
import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";

// PM-4-3: the Reach section on the homepage shows the product's four figures,
// read by awaiting the metric functions. The metrics are mocked.

const getSprintCount = vi.fn<() => Promise<number>>();
const getNorthStar = vi.fn<() => Promise<number>>();
const getEngagement = vi.fn<() => Promise<number>>();
const getVelocity = vi.fn<() => Promise<number>>();
const getFeatureCount = vi.fn<() => Promise<number>>();
vi.mock("@/lib/product-metrics", () => ({
  getSprintCount: () => getSprintCount(),
  getNorthStar: () => getNorthStar(),
  getEngagement: () => getEngagement(),
  getVelocity: () => getVelocity(),
  getFeatureCount: () => getFeatureCount(),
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

describe("PM-4-3: the Reach section on the homepage", () => {
  beforeEach(() => {
    getSprintCount.mockReset().mockResolvedValue(4);
    getNorthStar.mockReset().mockResolvedValue(4242);
    getEngagement.mockReset().mockResolvedValue(1234);
    getVelocity.mockReset().mockResolvedValue(3.5);
    getFeatureCount.mockReset().mockResolvedValue(17);
  });

  it("renders a Reach section with the four labelled figures", async () => {
    const html = await render();
    const start = html.indexOf('data-element="home.reach"');
    expect(start).toBeGreaterThan(-1);
    const section = html.slice(start);
    expect(section).toContain(">Reach</h2>");
    for (const label of ["North star", "Engagement", "Velocity", "Features"]) {
      expect(section).toContain(`>${label}</span>`);
    }
  });

  it("shows the value that each metric function returned", async () => {
    const html = await render();
    expect(html).toContain(">4242</span>");
    expect(html).toContain(">1234</span>");
    expect(html).toContain(">3.5</span>");
    expect(html).toContain(">17</span>");
    expect(getNorthStar).toHaveBeenCalled();
    expect(getEngagement).toHaveBeenCalled();
    expect(getVelocity).toHaveBeenCalled();
    expect(getFeatureCount).toHaveBeenCalled();
  });

  it("sits below the existing homepage content", async () => {
    const html = await render();
    expect(html.indexOf('data-element="home.reach"')).toBeGreaterThan(html.indexOf('data-element="home.plain"'));
    expect(html.indexOf('data-element="home.reach"')).toBeGreaterThan(html.indexOf('data-element="home.scaffold"'));
  });

  it("links the section to /reach with the words Give reach", async () => {
    const html = await render();
    expect(html).toMatch(/<a[^>]*href="\/reach"[^>]*>Give reach<\/a>/);
  });

  it("falls back to zero figures when the database is unavailable", async () => {
    getNorthStar.mockRejectedValue(new Error("DATABASE_URL is not set"));
    const html = await render();
    expect(html).toContain('data-element="home.reach.north-star"');
    expect(html).toContain(">0</span>");
  });
});
