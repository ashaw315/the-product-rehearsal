import { describe, it, expect, vi, beforeEach } from "vitest";
import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";

// Sprint 5, PM-5-7: the homepage's "Where the brand has been" section sits beneath
// the existing content, has one sentence and exactly one link, to /brand/eras.

vi.mock("@/lib/product-metrics", () => ({ getSprintCount: async () => 5 }));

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

function section(html: string, id: string): string {
  const start = html.lastIndexOf("<section", html.indexOf(`data-element="${id}"`));
  return html.slice(start, html.indexOf("</section>", start));
}

describe("the homepage brand eras section (PM-5-7)", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("titles the section Where the brand has been", async () => {
    const html = renderToStaticMarkup(await Home());
    expect(section(html, "home.brand-eras")).toContain("Where the brand has been");
  });

  it("holds exactly one link, to /brand/eras, with the text Brand eras", async () => {
    const html = renderToStaticMarkup(await Home());
    const body = section(html, "home.brand-eras");
    expect(body.match(/<a /g)).toHaveLength(1);
    expect(body).toContain('href="/brand/eras"');
    expect(body).toContain(">Brand eras</a>");
  });

  it("sits beneath the foundation card and above the Reach section", async () => {
    const html = renderToStaticMarkup(await Home());
    const card = html.indexOf('data-element="home.scaffold.brand.card"');
    const brandEras = html.indexOf('data-element="home.brand-eras"');
    const reach = html.indexOf('data-element="home.reach"');
    expect(brandEras).toBeGreaterThan(card);
    expect(brandEras).toBeLessThan(reach);
  });
});
