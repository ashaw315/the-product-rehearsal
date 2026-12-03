import { describe, it, expect, vi } from "vitest";
import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";

// PM-6-7: the Where the brand has been section on the homepage. It sits after
// the existing content, has one link to /brand/eras, and the link reads Brand eras.

vi.mock("@/lib/product-metrics", () => ({
  getSprintCount: async () => 6,
  getNorthStar: async () => 1,
  getEngagement: async () => 1,
  getVelocity: async () => 1,
  getFeatureCount: async () => 1,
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

describe("the Where the brand has been section", () => {
  it("sits after the existing content and links once to /brand/eras", async () => {
    const html = renderToStaticMarkup(await Home());
    const start = html.indexOf('data-element="home.brand-eras"');
    expect(start).toBeGreaterThan(html.indexOf('data-element="home.reach"'));
    const section = html.slice(start, html.indexOf("</section>", start));
    expect(section).toContain("Where the brand has been</h2>");
    expect(section.match(/<a /g)?.length).toBe(1);
    expect(section).toMatch(/<a [^>]*href="\/brand\/eras"[^>]*>Brand eras<\/a>/);
  });
});
