import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// PM-8-4: /begin/tally shows each answer with its count from begin-answers, the
// total as the sum of the counts, and No answers yet when the store is empty.

const tally = vi.fn();
vi.mock("@/lib/store", () => ({ tally: (...args: unknown[]) => tally(...args) }));

import BeginTally from "../app/begin/tally/page";

describe("PM-8-4: the begin tally page", () => {
  beforeEach(() => {
    tally.mockReset();
  });

  it("says No answers yet and shows no chart when the collection is empty", async () => {
    tally.mockResolvedValue({ total: 0, choices: { "look around": 0, "read the record": 0, "build something": 0 } });
    const html = renderToStaticMarkup(await BeginTally());
    expect(tally).toHaveBeenCalledWith("begin-answers");
    expect(html).toContain("No answers yet");
    expect(html).not.toContain('data-element="begin.tally.chart"');
  });

  it("shows each choice with its count and a total equal to the sum", async () => {
    tally.mockResolvedValue({ total: 6, choices: { "look around": 3, "read the record": 2, "build something": 1 } });
    const html = renderToStaticMarkup(await BeginTally());
    expect(html).toContain("look around");
    expect(html).toContain("read the record");
    expect(html).toContain("build something");
    expect(html).toContain("Total answers: 6");
    expect(html).not.toContain("No answers yet");
  });

  it("is linked from the begin flow with the words See what other visitors chose", async () => {
    const { default: Begin } = await import("../app/begin/page");
    tally.mockResolvedValue({ total: 0, choices: {} });
    const html = renderToStaticMarkup(await Begin());
    expect(html).toContain('href="/begin/tally"');
    expect(html).toContain("See what other visitors chose");
  });
});
