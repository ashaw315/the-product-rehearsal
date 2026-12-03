import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// Sprint 5, PM-5-4: the tally page reads the begin-answers collection. The store
// is mocked, so no database is needed.

const tally = vi.fn<(name: string) => Promise<{ total: number; choices?: Record<string, number> }>>();
vi.mock("@/lib/store", () => ({ tally: (name: string) => tally(name) }));

import BeginTally from "../app/begin/tally/page";

describe("the begin tally page (PM-5-4)", () => {
  beforeEach(() => tally.mockReset());

  it("says No answers yet and shows no chart when the collection is empty", async () => {
    tally.mockResolvedValue({ total: 0, choices: { "look around": 0, "read the record": 0, "build something": 0 } });
    const html = renderToStaticMarkup(await BeginTally());
    expect(tally).toHaveBeenCalledWith("begin-answers");
    expect(html).toContain("No answers yet");
    expect(html).not.toContain('data-element="begin.tally.chart"');
    expect(html).toContain("Total answers: 0");
  });

  it("shows each choice with its count and a total equal to their sum", async () => {
    tally.mockResolvedValue({
      total: 6,
      choices: { "look around": 3, "read the record": 2, "build something": 1 },
    });
    const html = renderToStaticMarkup(await BeginTally());
    expect(html).toContain("Look around: 3");
    expect(html).toContain("Read the record: 2");
    expect(html).toContain("Build something: 1");
    expect(html).toContain("Total answers: 6");
    expect(html).not.toContain("No answers yet");
  });

  it("links back to the Begin page", async () => {
    tally.mockResolvedValue({ total: 0, choices: {} });
    const html = renderToStaticMarkup(await BeginTally());
    expect(html).toContain('href="/begin"');
  });
});
