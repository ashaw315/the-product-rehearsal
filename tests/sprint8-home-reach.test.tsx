import { describe, it, expect, vi, beforeEach } from "vitest";
import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";

// PM-8-3: the homepage's Reach section shows four large figures, each read by
// awaiting its metric function, and links to /reach. The metrics are mocked.

const metrics = {
  getSprintCount: vi.fn(async () => 8),
  getNorthStar: vi.fn(async () => 1234),
  getEngagement: vi.fn(async () => 5678),
  getVelocity: vi.fn(async () => 3.5),
  getFeatureCount: vi.fn(async () => 42),
};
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
  return { MotionRoot: Pass, useMotion: () => ({}), Scene, Pin: Pass, Layer: Pass, Reveal: Pass, SplitText: Pass, ScrollColor: Pass };
});

import Home from "../app/page";

describe("PM-8-3: the Reach section on the homepage", () => {
  beforeEach(() => {
    for (const fn of Object.values(metrics)) fn.mockClear();
  });

  it("shows the four figures under the heading Reach, read from the metric functions", async () => {
    const html = renderToStaticMarkup(await Home());
    const section = html.slice(html.indexOf('data-element="home.reach"'));
    expect(section).toContain("Reach");
    for (const label of ["North star", "Engagement", "Velocity", "Features"]) expect(section).toContain(label);
    for (const value of ["1234", "5678", "3.5", "42"]) expect(section).toContain(`>${value}<`);
    expect(metrics.getNorthStar).toHaveBeenCalled();
    expect(metrics.getFeatureCount).toHaveBeenCalled();
  });

  it("links the section to /reach with the words Give reach", async () => {
    const html = renderToStaticMarkup(await Home());
    expect(html).toContain('href="/reach"');
    expect(html).toContain("Give reach");
  });

  it("shows zero for a metric that cannot be read, so the page still renders", async () => {
    metrics.getEngagement.mockRejectedValueOnce(new Error("down"));
    const html = renderToStaticMarkup(await Home());
    expect(html).toContain("Engagement");
    expect(html).toContain(">0<");
  });
});
