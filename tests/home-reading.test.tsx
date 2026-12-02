import { describe, it, expect, vi } from "vitest";
import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";

// Sprint 3, PM-3-1: a plain reading of the homepage box, three lines in regular
// weight with no accent, and one button that links to /begin. The metric
// functions are mocked and the motion toolbox is replaced by plain wrappers, so
// nothing needs a browser or a database.

vi.mock("@/lib/product-metrics", () => ({
  getSprintCount: () => Promise.resolve(3),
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

function readingSection(html: string): string {
  const start = html.indexOf('data-element="home.reading"');
  const end = html.indexOf("</section>", start);
  return html.slice(start, end);
}

describe("the plain reading under the homepage box (PM-3-1)", () => {
  it("sits beneath the existing box, after the scaffold", async () => {
    const html = await render();
    expect(html.indexOf('data-element="home.reading"')).toBeGreaterThan(html.indexOf('data-element="home.scaffold"'));
  });

  it("states what the box does in exactly three lines", async () => {
    const lines = readingSection(await render()).match(/<p[ >]/g) ?? [];
    expect(lines).toHaveLength(3);
  });

  it("uses no accent colour, no icon and no more than 40 words in the reading", async () => {
    const section = readingSection(await render());
    const text = section.replace(/<[^>]+>/g, " ").trim();
    expect(text.split(/\s+/).length).toBeLessThanOrEqual(40);
    expect(section).not.toMatch(/<svg|<img|<i[ >]/);
    const paragraphs = section.match(/<p[^>]*>/g) ?? [];
    for (const p of paragraphs) expect(p).not.toMatch(/color|accent/);
  });

  it("links its single button to /begin", async () => {
    const html = await render();
    expect(html).toContain('data-element="home.reading.begin" href="/begin"');
  });

  it("renders with no authentication prompt", async () => {
    const html = await render();
    expect(html).not.toMatch(/sign in|log in|password/i);
  });
});
