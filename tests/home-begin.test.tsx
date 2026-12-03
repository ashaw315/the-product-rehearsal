import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// Sprint 7, PM-7-1: beneath the homepage box, three plain lines of reading,
// and the box's button links to /begin. No sign-in is asked for.

const getSprintCount = vi.fn<() => Promise<number>>();
vi.mock("@/lib/product-metrics", () => ({ getSprintCount: () => getSprintCount() }));
vi.mock("../design/motion", () => import("./helpers/motion-stub"));

import Home from "../app/page";

describe("the homepage box and its plain reading", () => {
  beforeEach(() => {
    getSprintCount.mockReset();
    getSprintCount.mockResolvedValue(6);
  });

  it("links the box's button to /begin", async () => {
    const html = renderToStaticMarkup(await Home());
    expect(html).toContain('data-element="home.begin.box"');
    expect(html).toMatch(/<a[^>]*href="\/begin"[^>]*>Begin<\/a>/);
  });

  it("shows exactly three lines of plain reading beneath the box", async () => {
    const html = renderToStaticMarkup(await Home());
    expect(html.match(/data-element="home\.begin\.reading\.line"/g)?.length).toBe(3);
    expect(html.indexOf('data-element="home.begin.box"')).toBeLessThan(html.indexOf('data-element="home.begin.reading"'));
  });

  it("asks for no authentication", async () => {
    const html = renderToStaticMarkup(await Home());
    expect(html).not.toMatch(/sign in|log in|password|create an account/i);
  });
});
