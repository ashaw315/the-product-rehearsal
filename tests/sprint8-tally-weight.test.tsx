import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// PM-8-19: the Weight of answers section beneath the begin tally. Each bar is
// proportional to its count with the largest at full width; a zero count is a
// zero-width bar. The section only appears once there are answers. The store is
// mocked by collection name.

const tally = vi.fn();
vi.mock("@/lib/store", () => ({ tally: (...args: unknown[]) => tally(...args) }));

import BeginTally from "../app/begin/tally/page";

describe("PM-8-19: the tally weight view", () => {
  beforeEach(() => {
    tally.mockReset().mockImplementation(async (name: string) => {
      if (name === "begin-answers") return { total: 4, choices: { "look around": 4, "read the record": 0, "build something": 1 } };
      return { total: 0, choices: {} };
    });
  });

  it("opens a Weight of answers section beneath the tally, linked to the result page", async () => {
    const html = renderToStaticMarkup(await BeginTally());
    const tallyAt = html.indexOf("Total answers");
    const weightAt = html.indexOf('data-element="begin.tally.weight"');
    expect(weightAt).toBeGreaterThan(tallyAt);
    expect(html).toContain("Weight of answers");
    expect(html).toContain('href="/begin/tally/result"');
  });

  it("sizes each bar by its count, the largest at full width and zero counts at none", async () => {
    const html = renderToStaticMarkup(await BeginTally());
    expect(html).toContain("width:100.0%");
    expect(html).toContain("width:25.0%");
    expect(html).toContain("width:0.0%");
    expect(html).toContain('data-count="0"');
  });

  it("offers the Show weight action", async () => {
    const html = renderToStaticMarkup(await BeginTally());
    expect(html).toContain("Show weight");
  });

  it("shows no weight section while there are no answers", async () => {
    tally.mockReset().mockResolvedValue({ total: 0, choices: {} });
    const html = renderToStaticMarkup(await BeginTally());
    expect(html).not.toContain('data-element="begin.tally.weight"');
    expect(html).toContain("No answers yet");
  });
});
