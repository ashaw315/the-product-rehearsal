import { describe, it, expect, vi } from "vitest";
import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";

// PM-6-1: the plain reading beneath the homepage box. The metrics and the
// motion toolbox are replaced, so nothing needs a database or a browser.

vi.mock("@/lib/product-metrics", () => ({ getSprintCount: async () => 5 }));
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

describe("the plain reading on the homepage", () => {
  it("states what the box does in three lines and links the button to /begin", async () => {
    const html = renderToStaticMarkup(await Home());
    const start = html.indexOf('data-element="home.plain"');
    expect(start).toBeGreaterThan(-1);
    const section = html.slice(start, html.indexOf("</section>", start));
    expect(section.match(/<p[ >]/g)?.length).toBe(3);
    expect(section).toContain('href="/begin"');
    expect(section).not.toMatch(/sign in|log in|login/i);
    expect(section).not.toMatch(/<svg|<img/);
    const words = section.replace(/<[^>]+>/g, " ").trim().split(/\s+/).length;
    expect(words).toBeLessThanOrEqual(40);
  });
});
