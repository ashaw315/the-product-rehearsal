import { describe, it, expect, vi, beforeEach } from "vitest";
import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";

// PM-4-1: the plain reading beneath the homepage box, and the Begin button in it.
// The metrics and the motion toolbox are mocked, so nothing needs a database.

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

describe("PM-4-1: the plain reading beneath the homepage box", () => {
  beforeEach(() => {
    getSprintCount.mockReset();
    getSprintCount.mockResolvedValue(0);
  });

  it("places three lines of plain reading after the box", async () => {
    const html = await render();
    const start = html.indexOf('data-element="home.plain"');
    expect(start).toBeGreaterThan(html.indexOf('data-element="home.scaffold"'));
    const section = html.slice(start, html.indexOf("</section>", start));
    expect(section.match(/<p[ >]/g)).toHaveLength(3);
  });

  it("keeps the plain reading to regular weight, no accent and no icon", async () => {
    const html = await render();
    const section = html.slice(html.indexOf('data-element="home.plain"'), html.indexOf("</section>", html.indexOf('data-element="home.plain"')));
    expect(section).not.toContain("font-weight");
    expect(section).not.toContain("var(--era-accent)");
    expect(section).not.toMatch(/<svg|<img/);
  });

  it("links the button in the box to /begin and asks for no sign in", async () => {
    const html = await render();
    expect(html).toMatch(/<a[^>]*href="\/begin"[^>]*>Begin<\/a>/);
    expect(html).not.toMatch(/sign in|log in|password/i);
  });
});
