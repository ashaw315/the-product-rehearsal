import { describe, it, expect, vi, beforeEach } from "vitest";
import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";

// Sprint 2, PM-2-3: Growth's update is set over the Foundation, Sprint 0 card.
// The answer is rendered exactly as written, at least twice the size of the
// original card's text, and the original card and the striped bars stay
// visible beneath it. The metric functions are mocked and the motion toolbox
// is replaced by plain wrappers, so nothing needs a browser or a database.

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

const ANSWER =
  "This card marks the foundation the product was built on in Sprint 0. The striped bar below it marks what Sprint 1 replaced, and it stays visible so the change is on the record. Growth has made the meaning larger so it can be read at a glance.";

async function render() {
  return renderToStaticMarkup(await Home());
}

describe("the Growth update over the Foundation card (PM-2-3)", () => {
  beforeEach(() => {
    getSprintCount.mockReset();
    getSprintCount.mockResolvedValue(2);
  });

  it("carries the update label and the Growth department", async () => {
    const html = await render();
    expect(html).toContain("Update · Sprint 2 · Growth");
    expect(html).toContain("Updated in Sprint 2 by Growth");
  });

  it("lays the update after the Foundation, Sprint 0 card, inside the foundation scaffold", async () => {
    const html = await render();
    const foundation = html.indexOf("Foundation, Sprint 0");
    const update = html.indexOf('data-element="home.scaffold.growth"');
    expect(foundation).toBeGreaterThan(-1);
    expect(update).toBeGreaterThan(foundation);
    expect(update).toBeLessThan(html.indexOf(">Building</span>"));
  });

  it("renders the answer exactly as written", async () => {
    const html = await render();
    expect(html).toContain(ANSWER);
  });

  it("sets the answer at least twice the size of the original card text", async () => {
    const html = await render();
    const answer = html.match(/<p style="font-size:([\d.]+)rem[^"]*">This card marks/);
    expect(answer).not.toBeNull();
    const originalSize = 1.05; // .prose, the size the original card's text is set at
    expect(Number(answer![1])).toBeGreaterThanOrEqual(originalSize * 2);
  });

  it("keeps the original card, the striped bar and the earlier deprecation beneath the update", async () => {
    const html = await render();
    const original = html.indexOf('<p class="prose">Foundation, Sprint 0</p>');
    const growth = html.indexOf('data-element="home.scaffold.growth"');
    const band = html.indexOf("Deprecated in Sprint 2");
    const earlier = html.indexOf("Deprecated in Sprint 1");
    expect(original).toBeGreaterThan(-1);
    expect(band).toBeGreaterThan(growth);
    expect(earlier).toBeGreaterThan(band);
  });

  it("keeps the Essence update in place: nothing is removed", async () => {
    const html = await render();
    expect(html).toContain("Update · Sprint 1 · Essence");
    expect(html).toContain('data-element="home.scaffold.update"');
  });
});
