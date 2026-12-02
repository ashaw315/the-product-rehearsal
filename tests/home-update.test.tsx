import { describe, it, expect, vi, beforeEach } from "vitest";
import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";

// Sprint 1, PM-1-1: Essence's update is set over the Building stamp on the
// homepage. The original stays beneath it, marked as deprecated in Sprint 1.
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

describe("the homepage update to the Building stamp (PM-1-1)", () => {
  beforeEach(() => {
    getSprintCount.mockReset();
    getSprintCount.mockResolvedValue(1);
  });

  it("reads Foundation, Sprint 0 as Essence's update, labelled for Sprint 1", async () => {
    const html = await render();
    expect(html).toContain('data-element="home.scaffold.update"');
    expect(html).toContain(">Foundation, Sprint 0</p>");
    expect(html).toContain("Update · Sprint 1 · Essence");
  });

  it("keeps the original Building stamp beneath the update, marked deprecated in Sprint 1", async () => {
    const html = await render();
    const update = html.indexOf("Foundation, Sprint 0");
    const original = html.indexOf(">Building</span>");
    const band = html.indexOf("Deprecated in Sprint 1");
    expect(original).toBeGreaterThan(update);
    expect(band).toBeGreaterThan(original);
  });

  it("uses no opacity and no fades in the stamp", async () => {
    const html = await render();
    expect(html).not.toMatch(/opacity/i);
  });

  it("keeps the homepage's existing elements in their order", async () => {
    const html = await render();
    expect(html.indexOf('data-element="home.line"')).toBeLessThan(html.indexOf('data-element="home.scaffold"'));
  });
});
