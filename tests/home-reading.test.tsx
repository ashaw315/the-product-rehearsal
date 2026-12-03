import { describe, it, expect, vi, beforeEach } from "vitest";
import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";

// Sprint 5, PM-5-1: a plain reading section beneath the homepage box. Three
// lines of text and one link to /begin. The metric functions are mocked and
// the motion toolbox is replaced by plain wrappers.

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

function readingSection(html: string): string {
  const start = html.lastIndexOf("<section", html.indexOf('data-element="home.reading"'));
  return html.slice(start, html.indexOf("</section>", start));
}

describe("the plain reading beneath the homepage box (PM-5-1)", () => {
  beforeEach(() => {
    getSprintCount.mockReset();
    getSprintCount.mockResolvedValue(5);
  });

  it("renders exactly three lines of text in the reading section", async () => {
    const section = readingSection(await render());
    expect(section.match(/<p[ >]/g)).toHaveLength(3);
  });

  it("links the section's button to /begin", async () => {
    const section = readingSection(await render());
    expect(section).toContain('href="/begin"');
    expect(section).toContain(">Begin</a>");
  });

  it("keeps the section under 40 words and shows no sign-in prompt", async () => {
    const html = await render();
    const text = readingSection(html).replace(/<[^>]+>/g, " ");
    expect(text.trim().split(/\s+/).length).toBeLessThanOrEqual(40);
    expect(html.toLowerCase()).not.toContain("sign in");
  });
});
