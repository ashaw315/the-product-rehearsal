import { describe, it, expect, vi } from "vitest";
import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";

// Sprint 8 rebalance, homepage: the Sprint 8 Growth patch fills the column, the
// same width as the Earlier decision card, because the update slot lays its
// cards out as a grid that stretches each one. The Sprint 5 panel uses the
// ground colour with ink text, so the hero stays the only heavy accent.

vi.mock("@/lib/product-metrics", () => ({
  getSprintCount: () => Promise.resolve(8),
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
  return { MotionRoot: Pass, useMotion: () => ({}), Scene, Pin: Pass, Layer: Pass, Reveal: Pass, SplitText: Pass, ScrollColor: Pass };
});

import Home from "../app/page";

describe("Sprint 8 rebalance: the homepage update slot", () => {
  it("lays the update slot out as a grid so the Sprint 8 patch and the Earlier card fill the column", async () => {
    const html = renderToStaticMarkup(await Home());
    const slotAt = html.indexOf('data-element="home.scaffold.brand.update-slot"');
    const slot = html.slice(slotAt, html.indexOf('data-element="home.scaffold.brand.card"', slotAt));
    expect(slot).toMatch(/display:grid/);
    expect(slot).toContain("Update · Sprint 8 · Growth");
    expect(slot).toContain("Update · Sprint 5 · Growth");
  });

  it("paints the Sprint 5 panel in the ground colour with ink text, not the cobalt accent", async () => {
    const html = renderToStaticMarkup(await Home());
    const start = html.indexOf('data-element="home.scaffold.brand.update"');
    const panel = html.slice(start, html.indexOf("</p>", start));
    expect(panel).toContain("background:var(--era-ground)");
    expect(panel).toContain("color:var(--era-ink)");
    expect(panel).not.toContain("var(--era-accent)");
  });
});
