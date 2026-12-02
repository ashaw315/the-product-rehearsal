import { describe, it, expect, vi, beforeEach } from "vitest";
import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";

// PM-4-7: the "Where the brand has been" section on the homepage. It sits below
// the foundation card, above the footer, and holds exactly one link to /brand/eras.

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

describe("PM-4-7: Where the brand has been, on the homepage", () => {
  beforeEach(() => {
    getSprintCount.mockReset().mockResolvedValue(4);
  });

  it("links to /brand/eras with the words Brand eras", async () => {
    const html = await render();
    expect(html).toMatch(/<a[^>]*href="\/brand\/eras"[^>]*>Brand eras<\/a>/);
  });

  it("heads the section Where the brand has been, with exactly one link in it", async () => {
    const html = await render();
    const start = html.indexOf('data-element="home.eras"');
    const section = html.slice(start, html.indexOf("</section>", start));
    expect(section).toContain(">Where the brand has been</h2>");
    expect(section.match(/<a[\s>]/g)).toHaveLength(1);
  });

  it("sits beneath the foundation card and above the footer", async () => {
    const html = await render();
    const eras = html.indexOf('data-element="home.eras"');
    expect(eras).toBeGreaterThan(html.indexOf('data-element="home.scaffold.brand"'));
    expect(eras).toBeGreaterThan(html.indexOf('data-element="home.reach"'));
    expect(eras).toBeGreaterThan(html.indexOf('data-element="home.plain"'));
  });
});
