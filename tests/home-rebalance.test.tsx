import { describe, it, expect, vi, beforeEach } from "vitest";
import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";

// Rebalance of the homepage: the Sprint 1 card is set left with clear space
// below it, so it no longer crowds the rotated Sprint 2 card, and the first
// stripe band has a 48px gap beneath it before the next band. The metric
// functions are mocked and the motion toolbox is replaced by plain wrappers.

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

function styleOf(html: string, element: string): string {
  const match = html.match(new RegExp(`data-element="${element.replace(/\./g, "\\.")}"[^>]*style="([^"]*)"`));
  return match ? match[1] : "";
}

describe("the homepage rebalance", () => {
  beforeEach(() => {
    getSprintCount.mockReset();
    getSprintCount.mockResolvedValue(2);
  });

  it("sets the Sprint 1 card left, with clear space below it", async () => {
    const html = await render();
    const style = styleOf(html, "home.scaffold.update");
    expect(style).toContain("margin-left:-1.5rem");
    expect(style).toContain("margin-bottom:4rem");
  });

  it("separates the stripe bands with a 48px vertical gap", async () => {
    const html = await render();
    expect(styleOf(html, "home.scaffold.bars")).toContain("margin-bottom:48px");
  });

  it("keeps the elements of the scaffold in their order", async () => {
    const html = await render();
    const order = ["home.scaffold.update", "home.scaffold.growth", "home.scaffold.bars", "home.scaffold.lower"].map(
      (el) => html.indexOf(`data-element="${el}"`),
    );
    expect(order.every((i) => i >= 0)).toBe(true);
    expect([...order].sort((a, b) => a - b)).toEqual(order);
  });
});
