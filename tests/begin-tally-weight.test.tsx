import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// Sprint 7, PM-7-19: /begin/tally opens a Weight of answers section beneath the
// tally. Each answer is a bar proportional to its count, the largest at full
// width, read from begin-choices only. The feature store and motion are mocked.

const tally = vi.fn();
vi.mock("@/lib/store", () => ({ tally: (...args: unknown[]) => tally(...args) }));
vi.mock("../design/motion", () => import("./helpers/motion-stub"));

import BeginTally from "../app/begin/tally/page";

describe("the Weight of answers section", () => {
  beforeEach(() => {
    tally.mockReset();
  });

  it("opens beneath the tally and links to the result page", async () => {
    tally.mockResolvedValue({ total: 3, choices: { "look around": 2, "read the record": 1, "build something": 0 } });
    const html = renderToStaticMarkup(await BeginTally());
    expect(html).toContain("Weight of answers");
    expect(html.indexOf('data-element="begin.tally.chart"')).toBeLessThan(html.indexOf('data-element="begin.tally.weight"'));
    const section = html.slice(html.indexOf('data-element="begin.tally.weight"'));
    expect(section).toMatch(/<a[^>]*href="\/begin\/tally\/result"[^>]*>/);
    expect(html).toMatch(/data-action="main"[^>]*>Show weight</);
  });

  it("sizes the largest answer at full width and zero answers at no width", async () => {
    tally.mockResolvedValue({ total: 3, choices: { "look around": 2, "read the record": 1, "build something": 0 } });
    const html = renderToStaticMarkup(await BeginTally());
    const section = html.slice(html.indexOf('data-element="begin.tally.weight"'));
    const widths = [...section.matchAll(/data-element="begin\.tally\.weight\.rows\.bar" data-width="(\d+)"/g)].map((m) => Number(m[1]));
    expect(widths).toEqual([100, 50, 0]);
  });

  it("gives zero width to every answer when nothing has been chosen", async () => {
    tally.mockResolvedValue({ total: 0, choices: {} });
    const html = renderToStaticMarkup(await BeginTally());
    const section = html.slice(html.indexOf('data-element="begin.tally.weight"'));
    const widths = [...section.matchAll(/data-element="begin\.tally\.weight\.rows\.bar" data-width="(\d+)"/g)].map((m) => Number(m[1]));
    expect(widths).toEqual([0, 0, 0]);
  });
});
