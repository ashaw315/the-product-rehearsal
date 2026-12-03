import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// Sprint 5, PM-5-20: the Weight of answers section opens beneath the tally on
// /begin/tally. Each answer's bar is proportional to its count, the largest is
// full width, and zero counts have no width. The store is mocked.

const tally = vi.fn<(name: string) => Promise<{ total: number; choices?: Record<string, number> }>>();
vi.mock("@/lib/store", () => ({ tally: (name: string) => tally(name) }));

import BeginTally from "../app/begin/tally/page";

describe("the tally weight view (PM-5-20)", () => {
  beforeEach(() => {
    tally.mockReset();
    tally.mockResolvedValue({
      total: 4,
      choices: { "look around": 0, "read the record": 1, "build something": 3 },
    });
  });

  it("opens the section beneath the tally, titled Weight of answers", async () => {
    const html = renderToStaticMarkup(await BeginTally());
    const chart = html.indexOf('data-element="begin.tally.chart"');
    const weight = html.indexOf('data-element="begin.tally.weight"');
    expect(html).toContain(">Weight of answers</h2>");
    expect(weight).toBeGreaterThan(chart);
  });

  it("sizes each answer by its count, widest first, with zero counts at no width", async () => {
    const html = renderToStaticMarkup(await BeginTally());
    const section = html.slice(html.indexOf('data-element="begin.tally.weight"'));
    const build = section.indexOf("Build something: 3");
    const read = section.indexOf("Read the record: 1");
    const look = section.indexOf("Look around: 0");
    expect(build).toBeLessThan(read);
    expect(read).toBeLessThan(look);
    expect(section.slice(build)).toContain("width:100%");
    expect(section.slice(read)).toContain("width:33.3%");
    expect(section.slice(look)).toContain("width:0%");
  });

  it("links to the result page with the main action Show weight", async () => {
    const html = renderToStaticMarkup(await BeginTally());
    expect(html).toContain(">Show weight</a>");
    expect(html.match(/data-action="main"/g)).toHaveLength(1);
    expect(html).toContain('href="/begin/tally/result"');
  });
});
