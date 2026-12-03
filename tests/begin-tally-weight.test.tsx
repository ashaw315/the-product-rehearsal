import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// PM-6-19: the Weight of answers section beneath the begin tally. Each answer's
// bar is proportional to its count, the largest at full width, and zero counts
// give zero-width bars. The store is mocked.

const tally = vi.fn();
vi.mock("@/lib/store", () => ({ tally: (...args: unknown[]) => tally(...args) }));

import BeginTally from "../app/begin/tally/page";

function widths(html: string): Record<string, number> {
  return Object.fromEntries(
    [...html.matchAll(/data-bar="([^"]+)"[\s\S]*?data-width="([\d.]+)"/g)].map((m) => [m[1], Number(m[2])]),
  );
}

describe("the weight of answers", () => {
  beforeEach(() => {
    tally.mockReset();
  });

  it("sizes each answer by its count, with the largest at full width and zero counts at zero", async () => {
    tally.mockResolvedValue({ total: 4, choices: { "look around": 4, "read the record": 2, "build something": 0 } });
    const html = renderToStaticMarkup(await BeginTally());
    expect(html.indexOf("Weight of answers")).toBeGreaterThan(html.indexOf('data-element="begin.tally.chart"'));
    const w = widths(html);
    expect(w["look around"]).toBe(100);
    expect(w["read the record"]).toBe(50);
    expect(w["build something"]).toBe(0);
  });

  it("is a zero-width set of bars when nothing has been answered", async () => {
    tally.mockResolvedValue({ total: 0, choices: { "look around": 0, "read the record": 0, "build something": 0 } });
    const html = renderToStaticMarkup(await BeginTally());
    expect(html).toContain("Weight of answers");
    expect(Object.values(widths(html)).every((v) => v === 0)).toBe(true);
  });

  it("links to the result page and has the Show weight main action", async () => {
    tally.mockResolvedValue({ total: 0, choices: {} });
    const html = renderToStaticMarkup(await BeginTally());
    expect(html).toMatch(/data-action="main"[^>]*>Show weight</);
    expect(html).toMatch(/<a [^>]*href="\/begin\/tally\/result"|<a href="\/begin\/tally\/result"/);
  });
});
