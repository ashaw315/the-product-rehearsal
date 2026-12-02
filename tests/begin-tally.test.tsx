import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// Sprint 2, PM-2-5: the tally page reads the begin-answers collection and shows
// each choice with its count and the total, or "No answers yet" when empty. The
// feature store is mocked, so nothing here needs a database.

const tally = vi.fn<(name: string) => Promise<{ total: number; choices?: Record<string, number> }>>();
vi.mock("@/lib/store", () => ({ tally: (name: string) => tally(name) }));

import TallyPage from "../app/begin/tally/page";
import Begin from "../app/begin/page";

async function render() {
  return renderToStaticMarkup(await TallyPage());
}

describe("the begin tally page (PM-2-5)", () => {
  beforeEach(() => {
    tally.mockReset();
  });

  it("reads the begin-answers collection", async () => {
    tally.mockResolvedValue({ total: 0, choices: { "look around": 0, "read the record": 0, "build something": 0 } });
    await render();
    expect(tally).toHaveBeenCalledWith("begin-answers");
  });

  it("says No answers yet and draws no chart when the collection is empty", async () => {
    tally.mockResolvedValue({ total: 0, choices: { "look around": 0, "read the record": 0, "build something": 0 } });
    const html = await render();
    expect(html).toContain("No answers yet");
    expect(html).not.toContain('data-element="begin.tally.chart"');
  });

  it("shows each choice with its count, and a total equal to their sum", async () => {
    tally.mockResolvedValue({
      total: 7,
      choices: { "look around": 3, "read the record": 1, "build something": 3 },
    });
    const html = await render();
    expect(html).toContain('data-element="begin.tally.chart"');
    expect(html).toContain(">Look around</p>");
    expect(html).toContain(">Read the record</p>");
    expect(html).toContain(">Build something</p>");
    expect(html).toContain("Total answers: 7");
    expect(html).not.toContain("No answers yet");
  });

  it("shows whole-number counts only", async () => {
    tally.mockResolvedValue({ total: 2, choices: { "look around": 1.7, "read the record": 1, "build something": 0 } });
    const html = await render();
    expect(html).toContain("Total answers: 2");
    expect(html).not.toMatch(/\b1\.7\b/);
  });

  it("says the answers can't be read, rather than claiming none, when the store fails", async () => {
    tally.mockRejectedValue(new Error("DATABASE_URL is not set"));
    const html = await render();
    expect(html).toContain("can&#x27;t be read right now");
    expect(html).not.toContain("No answers yet");
  });
});

describe("the link to the tally from the begin flow (PM-2-5)", () => {
  it("is set at the end of the begin flow with the words See what other visitors chose", () => {
    const html = renderToStaticMarkup(<Begin />);
    expect(html).toMatch(/<a\b[^>]*href="\/begin\/tally"[^>]*>See what other visitors chose<\/a>/);
  });
});
