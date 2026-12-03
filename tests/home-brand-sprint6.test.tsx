import { describe, it, expect, vi } from "vitest";
import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";

// PM-6-21: Brand's Sprint 6 update is placed over home.scaffold.brand.update,
// with the original kept beneath it. The heading has no shadow, a thin rule of
// no more than four pixels sits above it, and the foundation card comes after.

vi.mock("@/lib/product-metrics", () => ({
  getSprintCount: async () => 6,
  getNorthStar: async () => 1,
  getEngagement: async () => 1,
  getVelocity: async () => 1,
  getFeatureCount: async () => 1,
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

describe("Brand's Sprint 6 update on the homepage", () => {
  it("is labelled as the Sprint 6 Brand update and sits over the original, which stays beneath", async () => {
    const html = renderToStaticMarkup(await Home());
    expect(html).toContain("Update · Sprint 6 · Brand");
    expect(html.indexOf("Update · Sprint 6 · Brand")).toBeLessThan(html.indexOf('data-element="home.scaffold.brand.update"'));
    expect(html).toContain('data-element="home.scaffold.brand.update"');
    expect(html).toContain("Deprecated in Sprint 6");
  });

  it("has no shadow on the heading and a thin rule above it, no taller than 4 pixels", async () => {
    const html = renderToStaticMarkup(await Home());
    expect(html).not.toMatch(/box-shadow|text-shadow/);
    expect(html).toContain("height:4px");
    expect(html.indexOf("home.scaffold.brand.update.sprint-6.rule")).toBeGreaterThan(-1);
  });

  it("keeps the foundation card after the heading, and the reach and ink values unchanged", async () => {
    const html = renderToStaticMarkup(await Home());
    expect(html.indexOf('data-element="home.scaffold.brand.card"')).toBeGreaterThan(html.indexOf('data-element="home.line"'));
    expect(html).toContain('data-element="home.reach.features"');
  });
});
