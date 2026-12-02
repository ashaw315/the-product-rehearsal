import { describe, it, expect, vi, beforeEach } from "vitest";
import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";

// Sprint 3, PM-3-3: the Reach section on the homepage shows the product's four
// figures, awaited from lib/product-metrics inside the server component. The
// metric functions are mocked and the motion toolbox is replaced by plain
// wrappers, so nothing needs a browser or a database.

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

const render = async () => renderToStaticMarkup(await Home());

describe("the Reach section on the homepage (PM-3-3)", () => {
  beforeEach(() => {
    getSprintCount.mockReset().mockResolvedValue(3);
    getNorthStar.mockReset().mockResolvedValue(1111);
    getEngagement.mockReset().mockResolvedValue(2222);
    getVelocity.mockReset().mockResolvedValue(3333);
    getFeatureCount.mockReset().mockResolvedValue(4444);
  });

  it("is headed Reach and shows all four figures with their labels", async () => {
    const html = await render();
    expect(html).toContain(">Reach</h2>");
    for (const label of ["North star", "Engagement", "Velocity", "Features"]) expect(html).toContain(`>${label}</p>`);
    for (const value of ["1111", "2222", "3333", "4444"]) expect(html).toContain(`>${value}</p>`);
  });

  it("reads each figure from its matching metric function", async () => {
    await render();
    expect(getNorthStar).toHaveBeenCalled();
    expect(getEngagement).toHaveBeenCalled();
    expect(getVelocity).toHaveBeenCalled();
    expect(getFeatureCount).toHaveBeenCalled();
  });

  it("sits below the existing homepage content", async () => {
    const html = await render();
    const reach = html.indexOf('data-element="home.reach"');
    expect(reach).toBeGreaterThan(html.indexOf('data-element="home.scaffold"'));
    expect(reach).toBeGreaterThan(html.indexOf('data-element="home.reading"'));
  });

  it("sets the figures in the declarative size, at least twice body text", async () => {
    const html = await render();
    expect(html).toContain('<p class="declarative" style="margin:0">1111</p>');
  });

  it("links to /reach with the words Give reach", async () => {
    const html = await render();
    expect(html).toContain('href="/reach"');
    expect(html).toContain("Give reach");
  });

  it("still renders the figures it can read when one metric fails", async () => {
    getVelocity.mockReset().mockRejectedValue(new Error("DATABASE_URL is not set"));
    const html = await render();
    expect(html).toContain(">1111</p>");
    expect(html).toContain('data-element="home.reach.velocity"');
    expect(html).toContain(">—</p>");
  });
});
