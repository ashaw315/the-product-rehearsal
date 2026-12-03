import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// Sprint 8 rebalance, /begin/tally: the count sits directly under the Show
// weight button with a short gap, and every tally row has the same fixed
// height, so the rules between rows fall at even intervals. The feature store
// is mocked, so nothing touches a database.

const tally = vi.fn();
vi.mock("@/lib/store", () => ({ tally: (...args: unknown[]) => tally(...args) }));

import BeginTally from "../app/begin/tally/page";

describe("Sprint 8 rebalance: the begin tally layout", () => {
  beforeEach(() => {
    tally.mockReset();
    tally.mockImplementation((name: string) =>
      Promise.resolve(
        name === "tally-weight-views"
          ? { total: 1, choices: {} }
          : { total: 3, choices: { "look around": 1, "read the record": 1, "build something": 1 } },
      ),
    );
  });

  it("puts the count directly under Show weight with a short gap, left-aligned in its column", async () => {
    const html = renderToStaticMarkup(await BeginTally());
    const weight = html.slice(html.indexOf('data-element="begin.tally.weight"'));
    const button = weight.indexOf(">Show weight</button>");
    const count = weight.indexOf('<p class="mono" style="margin:0.5rem 0 0">1</p>');
    expect(button).toBeGreaterThan(-1);
    expect(count).toBeGreaterThan(button);
    expect(weight.slice(button, count)).not.toContain("<li");
    expect(weight).toContain("justify-items:start");
  });

  it("gives every tally row the same fixed height, so the rules fall at even intervals", async () => {
    const html = renderToStaticMarkup(await BeginTally());
    const chart = html.slice(html.indexOf('data-element="begin.tally.chart"'), html.indexOf('data-element="begin.tally.weight"'));
    const rows = chart.match(/<li [^>]*style="[^"]*"/g) ?? [];
    expect(rows).toHaveLength(3);
    for (const row of rows) {
      expect(row).toContain("min-height:4.5rem");
      expect(row).toContain("align-content:center");
    }
  });
});
