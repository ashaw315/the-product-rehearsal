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

  it("shifts the update patch right, away from the stamp and band", async () => {
    const html = await render();
    const update = html.match(/<div data-element="home\.scaffold\.update"[^>]*>/);
    expect(update).not.toBeNull();
    expect(update![0]).toContain("margin-left:min(40%, 20rem)");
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
