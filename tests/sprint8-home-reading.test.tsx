import { describe, it, expect, vi, beforeEach } from "vitest";
import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";

// PM-8-1: beneath the homepage box, three plain lines and one link to /begin.
// Metrics are mocked and the motion toolbox is replaced by plain wrappers.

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
  return { MotionRoot: Pass, useMotion: () => ({}), Scene, Pin: Pass, Layer: Pass, Reveal: Pass, SplitText: Pass, ScrollColor: Pass };
});

import Home from "../app/page";

describe("PM-8-1: the plain reading beneath the homepage box", () => {
  beforeEach(() => {
    getSprintCount.mockReset().mockResolvedValue(8);
  });

  it("shows three plain lines and a link to /begin, with no sign-in prompt", async () => {
    const html = renderToStaticMarkup(await Home());
    const start = html.indexOf('data-element="home.reading"');
    expect(start).toBeGreaterThan(-1);
    const section = html.slice(start, html.indexOf("</section>", start));
    expect(section.match(/<p[ >]/g)).toHaveLength(3);
    const lines = section.match(/<p[^>]*>/g) ?? [];
    for (const tag of lines) expect(tag).not.toMatch(/color|font-weight/);
    expect(section).toContain('href="/begin"');
    expect(html).not.toMatch(/sign in|log in|password/i);
  });
});
