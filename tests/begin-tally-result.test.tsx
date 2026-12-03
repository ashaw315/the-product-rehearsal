import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// Sprint 5, PM-5-12: /begin/tally/result shows the running totals from the
// begin-answers collection as counts only. The store is mocked.

const tally = vi.fn<(name: string) => Promise<{ total: number; choices?: Record<string, number> }>>();
vi.mock("@/lib/store", () => ({ tally: (name: string) => tally(name) }));

import Result from "../app/begin/tally/result/page";
import Tally from "../app/begin/tally/page";

describe("the begin tally result page (PM-5-12)", () => {
  beforeEach(() => {
    tally.mockReset();
    tally.mockResolvedValue({ total: 9, choices: { "look around": 5, "read the record": 3, "build something": 1 } });
  });

  it("renders the totals for each choice and the overall total", async () => {
    const html = renderToStaticMarkup(await Result());
    expect(tally).toHaveBeenCalledWith("begin-answers");
    expect(html).toContain("Look around");
    expect(html).toContain(">5</span>");
    expect(html).toContain(">3</span>");
    expect(html).toContain(">1</span>");
    expect(html).toContain(">9</span>");
  });

  it("shows the largest count in the accent colour", async () => {
    const html = renderToStaticMarkup(await Result());
    const largest = html.slice(html.indexOf(">Look around<"));
    expect(largest.slice(0, largest.indexOf(">5</span>"))).toContain("var(--era-accent)");
  });

  it("is reached from the Begin tally page", async () => {
    const html = renderToStaticMarkup(await Tally());
    expect(html).toContain('href="/begin/tally/result"');
  });
});
