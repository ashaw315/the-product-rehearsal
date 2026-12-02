import { describe, it, expect, vi, beforeEach } from "vitest";
import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";

// PM-4-10: Essence's update over the foundation card. The card renders square
// to the grid, with no tilt, one solid colour and one line of type. The tilted
// original stays visible beneath it, marked as deprecated.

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

// The markup of the Sprint 4 update's wrapper: from its own reversal to its label.
function updateWrapper(html: string): string {
  const label = html.indexOf("Update · Sprint 4 · Essence");
  return html.slice(html.lastIndexOf('<div class="reversal"', label), label);
}

describe("PM-4-10: the foundation card stays square and flat", () => {
  beforeEach(() => {
    getSprintCount.mockReset().mockResolvedValue(4);
  });

  it("renders the update with no rotation or tilt transform", async () => {
    const html = await render();
    const wrapper = updateWrapper(html);
    expect(wrapper).toContain("transform:rotate(0deg) scale(1)");
    expect(wrapper).not.toMatch(/rotate\((?!0deg\))/);
  });

  it("gives the card one solid colour, with no gradient or shadow", async () => {
    const html = await render();
    const start = html.indexOf('data-element="home.scaffold.brand.card"');
    const card = html.slice(start, html.indexOf("</p>", start));
    expect(card).toContain("background:var(--era-second)");
    expect(card).not.toMatch(/gradient|box-shadow|text-shadow/);
  });

  it("holds one line of type at the label size", async () => {
    const html = await render();
    const start = html.indexOf('data-element="home.scaffold.brand.card"');
    const card = html.slice(start, html.indexOf("</div>", start));
    expect(card.match(/<p[ >]/g)).toHaveLength(1);
    expect(card).toContain('class="label"');
    expect(card).toContain("The foundation card stays square to the grid, in one solid color, with one line of type and no tilt.");
  });

  it("keeps the tilted original visible beneath the update, marked deprecated", async () => {
    const html = await render();
    const update = html.indexOf("Update · Sprint 4 · Essence");
    const original = html.indexOf("Update · Sprint 3 · Brand");
    expect(update).toBeGreaterThan(-1);
    expect(original).toBeGreaterThan(update);
    expect(html).toContain("transform:rotate(-1.2deg) scale(0.95)");
    expect(html).toContain("Deprecated in Sprint 4");
  });
});
