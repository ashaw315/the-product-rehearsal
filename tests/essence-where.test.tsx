import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// Sprint 7, PM-7-28: /essence/where renders with the feature and sprint counts
// as two labelled numbers and one choice; the homepage links to it exactly once.
// The metric functions and motion are mocked.

const getFeatureCount = vi.fn<() => Promise<number>>();
const getSprintCount = vi.fn<() => Promise<number>>();
const getEngagement = vi.fn<() => Promise<number>>();
const getVelocity = vi.fn<() => Promise<number>>();
const getNorthStar = vi.fn<() => Promise<number>>();
vi.mock("@/lib/product-metrics", () => ({
  getFeatureCount: () => getFeatureCount(),
  getSprintCount: () => getSprintCount(),
  getEngagement: () => getEngagement(),
  getVelocity: () => getVelocity(),
  getNorthStar: () => getNorthStar(),
}));
vi.mock("../design/motion", () => import("./helpers/motion-stub"));

import EssenceWhere from "../app/essence/where/page";
import Home from "../app/page";

describe("/essence/where", () => {
  beforeEach(() => {
    getFeatureCount.mockReset();
    getSprintCount.mockReset();
    getEngagement.mockResolvedValue(0);
    getVelocity.mockResolvedValue(0);
    getNorthStar.mockResolvedValue(0);
    getFeatureCount.mockResolvedValue(21);
    getSprintCount.mockResolvedValue(7);
  });

  it("shows the feature count and the sprint count as two labelled numbers", async () => {
    const html = renderToStaticMarkup(await EssenceWhere());
    expect(html).toContain("Features built");
    expect(html).toContain("Sprints completed");
    expect(html).toMatch(/data-element="essence\.where\.fact\.features"[\s\S]*?>21</);
    expect(html).toMatch(/data-element="essence\.where\.fact\.sprints"[\s\S]*?>7</);
  });

  it("offers one choice, a link to the pick page", async () => {
    const html = renderToStaticMarkup(await EssenceWhere());
    expect(html).toMatch(/<a[^>]*data-action="main"[^>]*href="\/essence\/where\/pick"/);
  });

  it("is linked from the homepage exactly once", async () => {
    getSprintCount.mockResolvedValue(7);
    const html = renderToStaticMarkup(await Home());
    expect(html.match(/href="\/essence\/where"/g)).toHaveLength(1);
  });
});
