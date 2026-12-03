import { describe, it, expect, vi } from "vitest";
import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";

// PM-8-36: Growth's Sprint 8 update sits over home.scaffold.brand.update-slot at
// the full width of its container, labelled Updated in Sprint 8. The earlier
// decision stays visible beneath it, and the Deprecated band keeps its place.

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

describe("PM-8-36: the update slot stays where the card was", () => {
  it("renders the Sprint 8 update over the slot, at full width and without rotation", async () => {
    const html = renderToStaticMarkup(await Home());
    const slotAt = html.indexOf('data-element="home.scaffold.brand.update-slot"');
    const slot = html.slice(slotAt, html.indexOf('data-element="home.scaffold.brand.card"', slotAt));
    expect(slot).toContain("Update · Sprint 8 · Growth");
    expect(slot).toContain("Updated in Sprint 8");
    expect(slot).toMatch(/width:100%/);
    expect(slot).not.toMatch(/rotate|skew|transform/);
  });

  it("keeps the earlier decision visible beneath the update, and the Deprecated band in place", async () => {
    const html = renderToStaticMarkup(await Home());
    const update = html.indexOf("Updated in Sprint 8");
    const earlier = html.indexOf("Earlier decision");
    const sprint5 = html.indexOf("The foundation card stays square to the grid, in one solid color, with one line of type and no tilt, and it is the largest card");
    expect(update).toBeGreaterThan(-1);
    expect(earlier).toBeGreaterThan(update);
    expect(sprint5).toBeGreaterThan(earlier);
    const band = html.indexOf("Deprecated in Sprint 5");
    expect(band).toBeGreaterThan(sprint5);
  });
});
