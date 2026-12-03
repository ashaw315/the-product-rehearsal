import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// PM-6-4: the begin tally page reads begin-answers as counts. The store is
// mocked, so nothing needs a database.

const tally = vi.fn();
vi.mock("@/lib/store", () => ({ tally: (...args: unknown[]) => tally(...args) }));

import BeginTally from "../app/begin/tally/page";
import Begin from "../app/begin/page";

async function render() {
  return renderToStaticMarkup(await BeginTally());
}

describe("the begin tally page", () => {
  beforeEach(() => {
    tally.mockReset();
  });

  it("says No answers yet and shows no chart when nothing has been answered", async () => {
    tally.mockResolvedValue({ total: 0, choices: { "look around": 0, "read the record": 0, "build something": 0 } });
    const html = await render();
    expect(html).toContain("No answers yet");
    expect(html).not.toContain("begin.tally.chart");
    expect(html).not.toContain("Total answers");
    expect(tally).toHaveBeenCalledWith("begin-answers");
  });

  it("shows each choice with its count and the total, which is the sum of the counts", async () => {
    tally.mockResolvedValue({ total: 6, choices: { "look around": 3, "read the record": 2, "build something": 1 } });
    const html = await render();
    expect(html).toContain("Look around");
    expect(html).toContain("Read the record");
    expect(html).toContain("Build something");
    expect(html).toMatch(/data-bar="look around"[\s\S]*?<\/li>/);
    expect(html).toContain('data-width="100"');
    expect(html).toContain("Total answers: <span class=\"mono\">6</span>");
    expect(html).not.toContain("No answers yet");
  });

  it("is linked from the end of the begin flow", () => {
    expect(renderToStaticMarkup(<Begin />)).toContain("See what other visitors chose");
  });
});
