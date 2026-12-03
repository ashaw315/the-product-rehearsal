import { describe, it, expect, vi } from "vitest";
import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";

// PM-8-7: the homepage's Where the brand has been section holds one sentence
// and one link, Brand eras, to /brand/eras. The metrics are mocked.

vi.mock("@/lib/product-metrics", () => ({
  getSprintCount: () => Promise.resolve(8),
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
  return { MotionRoot: Pass, useMotion: () => ({}), Scene, Pin: Pass, Layer: Pass, Reveal: Pass, SplitText: Pass, ScrollColor: Pass };
});

import Home from "../app/page";

describe("PM-8-7: Where the brand has been on the homepage", () => {
  it("holds the heading, one plain sentence and exactly one link to /brand/eras", async () => {
    const html = renderToStaticMarkup(await Home());
    const start = html.indexOf('data-element="home.brand-eras"');
    expect(start).toBeGreaterThan(-1);
    const section = html.slice(start, html.indexOf("</section>", start));
    expect(section).toContain("Where the brand has been");
    expect(section.match(/<a /g)).toHaveLength(1);
    expect(section).toContain('href="/brand/eras"');
    expect(section).toContain("Brand eras");
    expect(html.indexOf('data-element="home.brand-eras"')).toBeGreaterThan(html.indexOf('data-element="home.reach"'));
  });
});
