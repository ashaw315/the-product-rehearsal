import { describe, it, expect, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// PM-8-37: /reach/counts shows the north star and engagement as large numbers,
// the larger at the larger size, and /reach links to it. The metrics are mocked.

vi.mock("@/lib/product-metrics", () => ({
  getNorthStar: () => Promise.resolve(1234),
  getEngagement: () => Promise.resolve(567),
  getSprintCount: () => Promise.resolve(8),
  getFeatureCount: () => Promise.resolve(0),
  getVelocity: () => Promise.resolve(0),
}));

import ReachCounts from "../app/reach/counts/page";
import Reach from "../app/reach/page";

describe("PM-8-37: visitors served, counted", () => {
  it("shows both numbers, with the larger set at the larger font size", async () => {
    const html = renderToStaticMarkup(await ReachCounts());
    expect(html).toContain(">1234<");
    expect(html).toContain(">567<");
    const size = (value: number) => Number(html.match(new RegExp(`font-size:([\\d.]+)rem;line-height:1">${value}<`))?.[1]);
    expect(size(1234)).toBeGreaterThan(size(567));
  });

  it("is linked from the reach page as a new section", async () => {
    const html = renderToStaticMarkup(await Reach());
    expect(html).toContain('href="/reach/counts"');
    expect(html).toContain('data-element="reach.counts-link"');
  });
});
