import { describe, it, expect, vi, beforeEach } from "vitest";
import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";

// Sprint 1, PM-1-2: the homepage box links to /begin, and a plain reading
// beneath it says what the box does in three lines. No accent, no icon and no
// authentication prompt. The metric functions are mocked and the motion
// toolbox is replaced by plain wrappers.

const getSprintCount = vi.fn<() => Promise<number>>();
vi.mock("@/lib/product-metrics", () => ({ getSprintCount: () => getSprintCount() }));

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

// The plain reading: from its element to the end of its block (it holds only paragraphs).
function reading(html: string): string {
  const start = html.indexOf('data-element="home.begin.reading"');
  return html.slice(start, html.indexOf("</div>", start));
}

describe("the homepage box and its plain reading (PM-1-2)", () => {
  beforeEach(() => {
    getSprintCount.mockReset();
    getSprintCount.mockResolvedValue(1);
  });

  it("links the box's single button to /begin", async () => {
    const html = await render();
    const box = html.slice(html.indexOf('data-element="home.begin"'), html.indexOf('data-element="home.begin.reading"'));
    expect(box).toContain('href="/begin"');
    expect(box.match(/<a /g)?.length).toBe(1);
  });

  it("sets exactly three lines of plain reading beneath the box", async () => {
    const html = await render();
    expect(html.indexOf('data-element="home.begin.reading"')).toBeGreaterThan(html.indexOf('data-element="home.begin"'));
    expect(reading(html).match(/<p /g)?.length).toBe(3);
  });

  it("keeps the reading to no more than 40 words, with no accent, icon or authentication prompt", async () => {
    const html = await render();
    const text = reading(html).replace(/<[^>]+>/g, " ");
    expect(text.trim().split(/\s+/).length).toBeLessThanOrEqual(40);
    expect(reading(html)).not.toContain("--era-accent");
    expect(reading(html)).not.toContain("<svg");
    expect(html).not.toMatch(/sign in|log in|password|authenticat/i);
  });
});
