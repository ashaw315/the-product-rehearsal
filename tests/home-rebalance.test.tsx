import { describe, it, expect, vi, beforeEach } from "vitest";
import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";

// Rebalance of /: the Sprint 1 update is shifted right, clear of the stamp and
// band, and the reading text sits 24px below the Begin box. Only placement
// changes; the elements, their order and the hero stay as they were.
// The metric functions are mocked and the motion toolbox is replaced by plain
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

describe("the homepage rebalance (Sprint 1)", () => {
  beforeEach(() => {
    getSprintCount.mockReset();
    getSprintCount.mockResolvedValue(1);
  });

  it("moves the update patch into the right column, centred, directly above the band", async () => {
    const html = await render();
    const update = html.match(/<div data-element="home\.scaffold\.update"[^>]*>/);
    expect(update).not.toBeNull();
    // The scaffold is a two-column grid; the patch sits in column 2, centred,
    // in the row above the deprecated band.
    expect(html).toContain("display:grid;grid-template-columns:1fr 1fr");
    expect(update![0]).toContain("grid-column:2");
    expect(update![0]).toContain("grid-row:2");
    expect(update![0]).toContain("justify-self:center");
    // Its bottom margin clears the 1.5 degree turn and the 6px shadow, plus one rule width.
    expect(update![0]).toContain("margin-bottom:calc(0.5rem + 6px + 1px)");
    expect(html.indexOf('data-element="home.scaffold.update"')).toBeLessThan(html.indexOf("Deprecated in Sprint 1"));
    // The patch keeps its slight rotation.
    expect(html).toContain("rotate(1.5deg)");
  });

  it("sets 24px of space above the reading text, below the Begin box", async () => {
    const html = await render();
    const reading = html.match(/<div data-element="home\.begin\.reading"[^>]*>/);
    expect(reading).not.toBeNull();
    expect(reading![0]).toContain("margin-top:24px");
    expect(html.indexOf('data-element="home.begin"')).toBeLessThan(html.indexOf('data-element="home.begin.reading"'));
  });
});
