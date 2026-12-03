import { describe, it, expect, vi } from "vitest";
import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";

// PM-6-3: the Reach section on the homepage. The metric functions are mocked
// so each figure is known; the section must sit after the existing content.

vi.mock("@/lib/product-metrics", () => ({
  getSprintCount: async () => 5,
  getNorthStar: async () => 42,
  getEngagement: async () => 1234,
  getVelocity: async () => 3.5,
  getFeatureCount: async () => 17,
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

describe("the Reach section on the homepage", () => {
  it("shows the four figures, large, below the existing content", async () => {
    const html = renderToStaticMarkup(await Home());
    const reach = html.indexOf('data-element="home.reach"');
    expect(reach).toBeGreaterThan(html.indexOf('data-element="home.scaffold"'));
    const section = html.slice(reach);
    expect(section).toContain("<h2");
    expect(section).toContain("Reach</h2>");
    for (const label of ["North star", "Engagement", "Velocity", "Features"]) expect(section).toContain(label);
    for (const value of ["42", "1234", "3.5", "17"]) expect(section).toContain(`>${value}</dd>`);
    expect(section).toContain('href="/reach"');
    expect(section).toContain("Give reach");
    expect(section).toContain("font-size:2.5rem");
  });
});
