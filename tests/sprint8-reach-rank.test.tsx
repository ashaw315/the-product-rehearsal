import { describe, it, expect, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// PM-8-38: /reach/rank lists the metrics in descending order of use, the first
// at the largest size, and /reach/first links to it. getAllMetrics is mocked.

vi.mock("@/lib/product-metrics", () => ({
  getAllMetrics: () =>
    Promise.resolve({ sprintCount: 8, featureCount: 42, velocity: 3.5, engagement: 900, northStar: 1234, testsPassing: 100 }),
}));
vi.mock("@/lib/store", () => ({ tally: () => Promise.resolve({ total: 0, choices: {} }) }));

import Rank from "../app/reach/rank/page";
import First from "../app/reach/first/page";

describe("PM-8-38: most used first", () => {
  it("lists every metric in descending order of its value", async () => {
    const html = renderToStaticMarkup(await Rank());
    const order = [...html.matchAll(/data-rank="\d+"[^>]*>.*?<span[^>]*>([^<]+)<\/span><span[^>]*>(\d+(?:\.\d+)?)<\/span>/g)].map((m) =>
      Number(m[2]),
    );
    expect(order).toEqual([1234, 900, 100, 42, 8, 3.5]);
  });

  it("sets only the first listed element at the largest size", async () => {
    const html = renderToStaticMarkup(await Rank());
    expect(html.match(/font-size:2\.5rem/g)).toHaveLength(2);
    expect(html.match(/font-size:1\.05rem/g)?.length).toBeGreaterThan(0);
  });

  it("is linked from the first look page", async () => {
    const html = renderToStaticMarkup(await First());
    expect(html).toContain('href="/reach/rank"');
    expect(html.match(/aria-pressed=/g)).toHaveLength(4);
  });
});
