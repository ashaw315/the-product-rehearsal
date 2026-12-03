import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// Sprint 7, PM-7-3: the homepage's Reach section shows four large figures read
// by awaiting the metric functions, sits below the existing content, and links
// to /reach with the words Give reach. The metrics and motion are mocked.

const getSprintCount = vi.fn<() => Promise<number>>();
const getNorthStar = vi.fn<() => Promise<number>>();
const getEngagement = vi.fn<() => Promise<number>>();
const getVelocity = vi.fn<() => Promise<number>>();
const getFeatureCount = vi.fn<() => Promise<number>>();
vi.mock("@/lib/product-metrics", () => ({
  getSprintCount: () => getSprintCount(),
  getNorthStar: () => getNorthStar(),
  getEngagement: () => getEngagement(),
  getVelocity: () => getVelocity(),
  getFeatureCount: () => getFeatureCount(),
}));
vi.mock("../design/motion", () => import("./helpers/motion-stub"));

import Home from "../app/page";

describe("the homepage Reach section", () => {
  beforeEach(() => {
    getSprintCount.mockResolvedValue(6);
    getNorthStar.mockResolvedValue(49);
    getEngagement.mockResolvedValue(1200);
    getVelocity.mockResolvedValue(18.5);
    getFeatureCount.mockResolvedValue(12);
  });

  it("is headed Reach and shows the four figures read from the metrics", async () => {
    const html = renderToStaticMarkup(await Home());
    expect(html).toMatch(/<h2[^>]*>Reach<\/h2>/);
    for (const [key, label, value] of [
      ["north-star", "North star", "49"],
      ["engagement", "Engagement", "1200"],
      ["velocity", "Velocity", "18.5"],
      ["features", "Features", "12"],
    ] as const) {
      expect(html).toContain(label);
      expect(html).toContain(`data-element="home.reach.${key}.value"`);
      expect(html).toMatch(new RegExp(`data-element="home\\.reach\\.${key}\\.value"[^>]*>${value}<`));
    }
  });

  it("sits below the existing homepage content and links to /reach", async () => {
    const html = renderToStaticMarkup(await Home());
    expect(html.indexOf('data-element="home.reach"')).toBeGreaterThan(html.indexOf('data-element="home.scaffold"'));
    expect(html).toMatch(/<a[^>]*href="\/reach"[^>]*>Give reach<\/a>/);
  });

  it("still renders the Reach figures when the metrics can't be read", async () => {
    getEngagement.mockRejectedValue(new Error("DATABASE_URL is not set"));
    const html = renderToStaticMarkup(await Home());
    expect(html).toMatch(/data-element="home\.reach\.engagement\.value"[^>]*>0</);
  });
});
