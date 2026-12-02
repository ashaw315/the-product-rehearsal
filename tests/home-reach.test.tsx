import { describe, it, expect, vi, beforeEach } from "vitest";
import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";

// Sprint 2, PM-2-4: the homepage's Reach section shows the product's four
// figures, read by awaiting the metric functions. The metrics are mocked, so
// nothing here needs a database.

const metrics = vi.hoisted(() => ({
  getSprintCount: vi.fn<() => Promise<number>>(),
  getNorthStar: vi.fn<() => Promise<number>>(),
  getEngagement: vi.fn<() => Promise<number>>(),
  getVelocity: vi.fn<() => Promise<number>>(),
  getFeatureCount: vi.fn<() => Promise<number>>(),
}));

vi.mock("@/lib/product-metrics", () => ({
  getSprintCount: () => metrics.getSprintCount(),
  getNorthStar: () => metrics.getNorthStar(),
  getEngagement: () => metrics.getEngagement(),
  getVelocity: () => metrics.getVelocity(),
  getFeatureCount: () => metrics.getFeatureCount(),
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

describe("the Reach section on the homepage (PM-2-4)", () => {
  beforeEach(() => {
    metrics.getSprintCount.mockReset().mockResolvedValue(2);
    metrics.getNorthStar.mockReset().mockResolvedValue(1234);
    metrics.getEngagement.mockReset().mockResolvedValue(56);
    metrics.getVelocity.mockReset().mockResolvedValue(7);
    metrics.getFeatureCount.mockReset().mockResolvedValue(19);
  });

  it("is headed Reach and sits below the existing homepage content", async () => {
    const html = await render();
    const reach = html.indexOf('data-element="home.reach"');
    expect(reach).toBeGreaterThan(html.indexOf('data-element="home.scaffold.update"'));
    expect(html.slice(reach)).toContain(">Reach</h2>");
  });

  it("shows all four figures, each under its label", async () => {
    const html = await render();
    expect(html).toMatch(/>North star<\/span><span class="value"[^>]*>1,234</);
    expect(html).toMatch(/>Engagement<\/span><span class="value"[^>]*>56</);
    expect(html).toMatch(/>Velocity<\/span><span class="value"[^>]*>7</);
    expect(html).toMatch(/>Features<\/span><span class="value"[^>]*>19</);
  });

  it("reads each figure by awaiting its metric function", async () => {
    await render();
    expect(metrics.getNorthStar).toHaveBeenCalledTimes(1);
    expect(metrics.getEngagement).toHaveBeenCalledTimes(1);
    expect(metrics.getVelocity).toHaveBeenCalledTimes(1);
    expect(metrics.getFeatureCount).toHaveBeenCalledTimes(1);
  });

  it("sets the figures at 67px, more than twice the body text", async () => {
    const html = await render();
    const size = html.match(/class="value" style="font-size:([\d.]+)rem"/);
    expect(size).not.toBeNull();
    expect(Number(size![1]) * 16).toBeGreaterThanOrEqual(67);
    expect(Number(size![1])).toBeGreaterThanOrEqual(2 * 1.05);
  });

  it("links to /reach with the words Give reach", async () => {
    const html = await render();
    expect(html).toMatch(/<a\b[^>]*href="\/reach"[^>]*>\s*Give reach\s*<\/a>/);
  });

  it("still renders the section, with dashes, when a metric can't be read", async () => {
    metrics.getNorthStar.mockRejectedValue(new Error("DATABASE_URL is not set"));
    const html = await render();
    expect(html).toContain(">Reach</h2>");
    expect(html).toMatch(/>North star<\/span><span class="value"[^>]*>—</);
    expect(html).toMatch(/>Engagement<\/span><span class="value"[^>]*>56</);
  });
});
