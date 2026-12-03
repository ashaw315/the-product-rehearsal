import { describe, it, expect, vi, beforeEach } from "vitest";
import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";

// Sprint 5, PM-5-15: Growth's update is placed over the foundation card on the
// homepage. The original card stays beneath, with its deprecation bar, and the
// update reads first.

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

const UPDATE_TEXT =
  "The foundation card stays square to the grid, in one solid color, with one line of type and no tilt, and it is the largest card on the page, so it is the first thing a visitor reads.";

describe("the foundation card update (PM-5-15)", () => {
  beforeEach(() => {
    getSprintCount.mockReset();
    getSprintCount.mockResolvedValue(5);
  });

  it("carries the exact text and the label Update · Sprint 5 · Growth", async () => {
    const html = renderToStaticMarkup(await Home());
    expect(html).toContain(UPDATE_TEXT);
    expect(html).toContain("Update · Sprint 5 · Growth");
  });

  it("places the update before the foundation card, so it reads first", async () => {
    const html = renderToStaticMarkup(await Home());
    const update = html.indexOf('data-element="home.scaffold.brand.update"');
    const card = html.indexOf('data-element="home.scaffold.brand.card"');
    expect(update).toBeGreaterThan(-1);
    expect(update).toBeLessThan(card);
  });

  it("keeps the original card and its deprecation bar beneath the update", async () => {
    const html = renderToStaticMarkup(await Home());
    const update = html.indexOf(UPDATE_TEXT);
    const bar = html.indexOf("Deprecated in Sprint 5");
    const card = html.indexOf('data-element="home.scaffold.brand.card"');
    expect(bar).toBeGreaterThan(update);
    expect(card).toBeGreaterThan(bar);
  });

  it("gives the update one solid ground colour with ink text, no rotation on the card, and square corners", async () => {
    const html = renderToStaticMarkup(await Home());
    const start = html.indexOf('data-element="home.scaffold.brand.update"');
    const element = html.slice(start, html.indexOf("</div>", start));
    expect(element).toContain("background:var(--era-ground)");
    expect(element).toContain("color:var(--era-ink)");
    expect(element).toContain("border-radius:0");
    expect(element).not.toContain("rotate(");
  });
});
