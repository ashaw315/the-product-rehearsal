import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// Sprint 3, PM-3-4: the tally page reads begin-answers from the feature store on
// each render, shows each choice with its count and the total, and says so when
// there are no answers yet. The store is mocked, so nothing needs a database.

const tally = vi.fn();
vi.mock("@/lib/store", () => ({ tally: (name: string) => tally(name) }));
vi.mock("@/lib/store-client", () => ({
  send: vi.fn(() => Promise.resolve({ total: 0, choices: {} })),
  read: vi.fn(() => Promise.resolve({ total: 0, choices: {} })),
}));

import Tally from "../app/begin/tally/page";
import Begin from "../app/begin/page";
import declared from "../app/collections.json";

const render = async () => renderToStaticMarkup(await Tally());

describe("the begin tally page (PM-3-4)", () => {
  beforeEach(() => {
    tally.mockReset();
  });

  it("reads the begin-answers collection on each render", async () => {
    tally.mockResolvedValue({ total: 0, choices: { "look around": 0, "read the record": 0, "build something": 0 } });
    await render();
    expect(tally).toHaveBeenCalledWith("begin-answers");
  });

  it("says No answers yet and shows no chart when the collection is empty", async () => {
    tally.mockResolvedValue({ total: 0, choices: { "look around": 0, "read the record": 0, "build something": 0 } });
    const html = await render();
    expect(html).toContain("No answers yet");
    expect(html).not.toContain('data-element="begin.tally.chart"');
    expect(html).not.toContain('data-element="begin.tally.row.');
  });

  it("shows each choice with its count, and a total equal to the sum of the counts", async () => {
    tally.mockResolvedValue({ total: 10, choices: { "look around": 5, "read the record": 3, "build something": 2 } });
    const html = await render();
    expect(html).toContain("Look around: 5");
    expect(html).toContain("Read the record: 3");
    expect(html).toContain("Build something: 2");
    expect(html).toContain("Total answers: 10");
    expect(html).toContain('data-element="begin.tally.chart"');
    expect(html).not.toContain("No answers yet");
  });

  it("draws bars in the accent colour, sized to the counts", async () => {
    tally.mockResolvedValue({ total: 4, choices: { "look around": 4, "read the record": 2, "build something": 0 } });
    const html = await render();
    expect(html).toContain("width:100%");
    expect(html).toContain("width:50%");
    expect(html).toContain("background:var(--era-accent)");
  });

  it("says the answers can't be read when the store fails", async () => {
    tally.mockRejectedValue(new Error("DATABASE_URL is not set"));
    const html = await render();
    expect(html).toContain("cannot be read right now");
  });

  it("is linked from the end of the /begin flow with the words See what other visitors chose", () => {
    const html = renderToStaticMarkup(Begin());
    expect(html).toContain('href="/begin/tally"');
    expect(html).toContain("See what other visitors chose");
  });

  it("declares begin-answers as a choice collection of at most ten choices", () => {
    const c = (declared.collections as Record<string, { kind: string; choices?: string[] }>)["begin-answers"];
    expect(c.kind).toBe("choice");
    expect(c.choices!.length).toBeLessThanOrEqual(10);
  });
});
