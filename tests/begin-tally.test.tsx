import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// PM-4-4: the /begin/tally page shows each answer's count from begin-answers,
// the total of the counts shown, and "No answers yet" when there are none.
// The store is mocked; nothing reaches a database.

const tallyMock = vi.fn();
vi.mock("@/lib/store", () => ({ tally: (name: string) => tallyMock(name) }));

import BeginTally from "../app/begin/tally/page";

const empty = { total: 0, choices: { "look around": 0, "read the record": 0, "build something": 0 } };
const filled = { total: 6, choices: { "look around": 3, "read the record": 2, "build something": 1 } };

describe("PM-4-4: the /begin/tally page", () => {
  beforeEach(() => {
    tallyMock.mockReset();
  });

  it("reads the begin-answers collection", async () => {
    tallyMock.mockResolvedValue(empty);
    await BeginTally();
    expect(tallyMock).toHaveBeenCalledWith("begin-answers");
  });

  it("says No answers yet and shows no chart when the collection is empty", async () => {
    tallyMock.mockResolvedValue(empty);
    const html = renderToStaticMarkup(await BeginTally());
    expect(html).toContain("No answers yet");
    expect(html).not.toContain('data-element="begin.tally.chart"');
    expect(html).not.toContain("Total answers");
  });

  it("shows each choice with its count, the total, and the chart when there are answers", async () => {
    tallyMock.mockResolvedValue(filled);
    const html = renderToStaticMarkup(await BeginTally());
    expect(html).toContain('data-element="begin.tally.chart"');
    expect(html).toContain(">look around: <span");
    expect(html).toContain(">3</span>");
    expect(html).toContain(">2</span>");
    expect(html).toContain(">1</span>");
    expect(html).toContain(">Total answers: <span");
    expect(html).toContain(">6</span>");
    expect(html).not.toContain("No answers yet");
  });

  it("links to the result page", async () => {
    tallyMock.mockResolvedValue(empty);
    const html = renderToStaticMarkup(await BeginTally());
    expect(html).toMatch(/<a[^>]*href="\/begin\/tally\/result"/);
  });
});
