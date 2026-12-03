import { describe, it, expect, vi, beforeEach } from "vitest";
import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";

// Sprint 5, PM-5-3: the homepage's Reach section shows four of the product's own
// figures, each awaited from lib/product-metrics in the server component. The
// metric functions are mocked, so no database is needed.

const metrics = {
  getSprintCount: vi.fn<() => Promise<number>>(),
  getNorthStar: vi.fn<() => Promise<number>>(),
  getEngagement: vi.fn<() => Promise<number>>(),
  getVelocity: vi.fn<() => Promise<number>>(),
  getFeatureCount: vi.fn<() => Promise<number>>(),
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

describe("the homepage Reach section (PM-5-3)", () => {
  beforeEach(() => {
    metrics.getSprintCount.mockResolvedValue(5);
    metrics.getNorthStar.mockResolvedValue(111);
    metrics.getEngagement.mockResolvedValue(222);
    metrics.getVelocity.mockResolvedValue(3.5);
    metrics.getFeatureCount.mockResolvedValue(44);
  });

  it("renders a Reach heading with the four labelled figures", async () => {
    const html = renderToStaticMarkup(await Home());
    expect(html).toContain(">Reach</h2>");
    for (const label of ["North star", "Engagement", "Velocity", "Features"]) {
      expect(html).toContain(`>${label}</p>`);
    }
  });

  it("shows each figure from its metric function", async () => {
    const html = renderToStaticMarkup(await Home());
    expect(html).toContain(">111</p>");
    expect(html).toContain(">222</p>");
    expect(html).toContain(">3.5</p>");
    expect(html).toContain(">44</p>");
    expect(metrics.getNorthStar).toHaveBeenCalled();
    expect(metrics.getEngagement).toHaveBeenCalled();
    expect(metrics.getVelocity).toHaveBeenCalled();
    expect(metrics.getFeatureCount).toHaveBeenCalled();
  });

  it("links the section to /reach with the words Give reach", async () => {
    const html = renderToStaticMarkup(await Home());
    expect(html).toContain('href="/reach"');
    expect(html).toContain(">Give reach</a>");
  });
});
