import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// Sprint 7, PM-7-7: the homepage section Where the brand has been sits below
// the existing content, holds one plain sentence and exactly one link, to
// /brand/eras. The metric functions and motion are mocked.

const getSprintCount = vi.fn<() => Promise<number>>();
vi.mock("@/lib/product-metrics", () => ({ getSprintCount: () => getSprintCount() }));
vi.mock("../design/motion", () => import("./helpers/motion-stub"));

import Home from "../app/page";

describe("the homepage section Where the brand has been", () => {
  beforeEach(() => {
    getSprintCount.mockReset();
    getSprintCount.mockResolvedValue(7);
  });

  it("is headed Where the brand has been and sits below the existing content", async () => {
    const html = renderToStaticMarkup(await Home());
    expect(html).toMatch(/<h2[^>]*>Where the brand has been<\/h2>/);
    expect(html.indexOf('data-element="home.brand-eras"')).toBeGreaterThan(html.indexOf('data-element="home.scaffold"'));
  });

  it("holds exactly one link, labelled Brand eras, to /brand/eras", async () => {
    const html = renderToStaticMarkup(await Home());
    const start = html.indexOf('data-element="home.brand-eras"');
    const section = html.slice(start, html.indexOf("</section>", start));
    expect(section.match(/<a\b/g)?.length).toBe(1);
    expect(section).toMatch(/<a[^>]*href="\/brand\/eras"[^>]*>Brand eras<\/a>/);
  });
});
