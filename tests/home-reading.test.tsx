import { describe, it, expect, vi, beforeEach } from "vitest";
import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";

// Sprint 2, PM-2-1: a plain reading of the homepage box sits beneath it, in
// three lines of regular weight, with one button that links to /begin. The
// metric functions are mocked and the motion toolbox is replaced by plain
// wrappers, so nothing needs a browser or a database.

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

function readingBlock(html: string): string {
  const start = html.indexOf('data-element="home.reading"');
  const end = html.indexOf("</div>", start);
  return html.slice(start, end);
}

describe("the plain reading beneath the homepage box (PM-2-1)", () => {
  beforeEach(() => {
    getSprintCount.mockReset();
    getSprintCount.mockResolvedValue(2);
  });

  it("sits beneath the existing box, after the foundation card", async () => {
    const html = await render();
    expect(html.indexOf('data-element="home.scaffold"')).toBeLessThan(html.indexOf('data-element="home.reading"'));
  });

  it("states what the box does in exactly three lines", async () => {
    const block = readingBlock(await render());
    const lines = block.match(/<p\b[^>]*>[^<]+<\/p>/g) ?? [];
    expect(lines).toHaveLength(3);
    for (const line of lines) expect(line).toContain("font-weight:400");
  });

  it("keeps the reading to forty words or fewer, with no colour accent", async () => {
    const block = readingBlock(await render());
    const lines = (block.match(/<p\b[^>]*>[^<]+<\/p>/g) ?? []).map((p) => p.replace(/<[^>]+>/g, " ").trim());
    const words = lines.join(" ").split(/\s+/).filter(Boolean);
    expect(words.length).toBeLessThanOrEqual(40);
    expect(block).not.toMatch(/<svg|<img|<i\b/i);
    for (const line of lines) expect(line).not.toMatch(/color|accent/i);
  });

  it("links its single button to /begin", async () => {
    const block = readingBlock(await render());
    expect(block).toContain('href="/begin"');
    expect(block.match(/<a\b/g)).toHaveLength(1);
  });

  it("shows no authentication prompt", async () => {
    const html = await render();
    expect(html).not.toMatch(/sign in|log in|password|authenticate/i);
  });
});
