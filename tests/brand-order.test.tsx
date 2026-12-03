import { describe, it, expect } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// PM-6-22: the reading order page shows the three homepage elements in order,
// asks which was read first, and links back and forward. No store call at render.

import BrandOrder from "../app/brand/order/page";
import declared from "../app/collections.json";

describe("the reading order page", () => {
  it("shows the heading, the box and the foundation card in reading order", () => {
    const html = renderToStaticMarkup(<BrandOrder />);
    const at = ["Heading", "Box", "Foundation card"].map((l) => html.indexOf(`>${l}</span>`));
    expect(at.every((i) => i > -1)).toBe(true);
    expect([...at].sort((a, b) => a - b)).toEqual(at);
  });

  it("asks which did you read first, with three choices matching the elements", () => {
    const html = renderToStaticMarkup(<BrandOrder />);
    expect(html).toContain("Which did you read first?");
    expect(html.match(/<button/g)?.length).toBe(3);
  });

  it("links back to the homepage and forward to the shadow key", () => {
    const html = renderToStaticMarkup(<BrandOrder />);
    expect(html).toMatch(/<a [^>]*href="\/"/);
    expect(html).toMatch(/<a [^>]*href="\/brand\/shadow"/);
  });

  it("keeps brand-order-first to at most three keys", () => {
    const c = (declared.collections as Record<string, { kind: string; choices?: string[] }>)["brand-order-first"];
    expect(c).toMatchObject({ kind: "choice", choices: ["heading", "box", "foundation card"] });
  });
});
