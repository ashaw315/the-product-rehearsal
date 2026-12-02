import { describe, it, expect, vi } from "vitest";
import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";

// Sprint 3, PM-3-8: a section at the foot of the homepage, titled Where the brand
// has been, with one sentence and one link to /brand/eras. The metric functions
// are mocked and the motion toolbox is replaced by plain wrappers, so nothing
// needs a browser or a database.

vi.mock("@/lib/product-metrics", () => ({
  getSprintCount: () => Promise.resolve(3),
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

const render = async () => renderToStaticMarkup(await Home());

function section(html: string): string {
  const start = html.indexOf('data-element="home.brand-history"');
  return html.slice(start, html.indexOf("</section>", start));
}

describe("Where the brand has been, on the homepage (PM-3-8)", () => {
  it("is headed Where the brand has been and sits beneath the foundation card", async () => {
    const html = await render();
    expect(section(html)).toContain("Where the brand has been</h2>");
    expect(html.indexOf('data-element="home.brand-history"')).toBeGreaterThan(html.indexOf('data-element="home.scaffold"'));
  });

  it("holds exactly one link, to /brand/eras, with the text Brand eras", async () => {
    const links = section(await render()).match(/<a [^>]*>[^<]*<\/a>/g) ?? [];
    expect(links).toHaveLength(1);
    expect(links[0]).toContain('href="/brand/eras"');
    expect(links[0]).toContain(">Brand eras</a>");
  });

  it("gives one plain sentence on what the eras page shows", async () => {
    const text = section(await render()).replace(/<[^>]+>/g, " ");
    expect(text).toContain("The eras page lists the three brand statements, oldest first");
  });
});
