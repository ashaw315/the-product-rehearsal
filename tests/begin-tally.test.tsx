import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// Sprint 7, PM-7-4: /begin/tally shows the answer counts, their total, and
// No answers yet when there are none. The feature store and motion are mocked.

const tally = vi.fn();
vi.mock("@/lib/store", () => ({ tally: (...args: unknown[]) => tally(...args) }));
vi.mock("../design/motion", () => import("./helpers/motion-stub"));

import BeginTally from "../app/begin/tally/page";
import { barPercent } from "../app/components/Bars";

describe("/begin/tally", () => {
  beforeEach(() => {
    tally.mockReset();
  });

  it("says No answers yet and shows no chart when the collection is empty", async () => {
    tally.mockResolvedValue({ total: 0, choices: {} });
    const html = renderToStaticMarkup(await BeginTally());
    expect(html).toContain("No answers yet");
    expect(html).not.toContain('data-element="begin.tally.chart"');
    expect(html).toContain("Total answers: 0");
  });

  it("shows each choice with its count, and a total equal to the sum", async () => {
    tally.mockResolvedValue({ total: 6, choices: { "look around": 3, "read the record": 2, "build something": 1 } });
    const html = renderToStaticMarkup(await BeginTally());
    expect(html).not.toContain("No answers yet");
    expect(html).toContain('data-element="begin.tally.chart"');
    expect(html).toContain("Total answers: 6");
    expect(tally).toHaveBeenCalledWith("begin-choices");
    expect(html.match(/data-element="begin\.tally\.chart\.row"/g)?.length).toBe(3);
    const counts = [...html.matchAll(/data-element="begin\.tally\.chart\.count"[^>]*>(\d+)</g)].map((m) => Number(m[1]));
    expect(counts).toEqual([3, 2, 1]);
    expect(counts.reduce((a, b) => a + b, 0)).toBe(6);
  });

  it("links from the tally back to the question", async () => {
    tally.mockResolvedValue({ total: 0, choices: {} });
    const html = renderToStaticMarkup(await BeginTally());
    expect(html).toMatch(/<a[^>]*href="\/begin"[^>]*>Back to the question<\/a>/);
  });

  it("sizes each bar against the largest count, with zero for a zero count", () => {
    expect(barPercent(3, 3)).toBe(100);
    expect(barPercent(1, 4)).toBe(25);
    expect(barPercent(0, 4)).toBe(0);
    expect(barPercent(0, 0)).toBe(0);
  });
});
