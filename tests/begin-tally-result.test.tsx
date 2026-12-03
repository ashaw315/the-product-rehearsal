import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// PM-6-12: the tally result page shows the running totals of begin-answers as
// counts. The store is mocked; no free text is read.

const tally = vi.fn();
vi.mock("@/lib/store", () => ({ tally: (...args: unknown[]) => tally(...args) }));

import BeginTallyResult from "../app/begin/tally/result/page";
import BeginTally from "../app/begin/tally/page";

describe("the begin tally result page", () => {
  beforeEach(() => {
    tally.mockReset();
    tally.mockResolvedValue({ total: 5, choices: { "look around": 2, "read the record": 1, "build something": 2 } });
  });

  it("renders the running totals for each answer, read from begin-answers", async () => {
    const html = renderToStaticMarkup(await BeginTallyResult());
    expect(tally).toHaveBeenCalledWith("begin-answers");
    expect(html).toMatch(/data-total="look around"[\s\S]*?>2<\/span>/);
    expect(html).toMatch(/data-total="read the record"[\s\S]*?>1<\/span>/);
    expect(html).toMatch(/data-total="build something"[\s\S]*?>2<\/span>/);
  });

  it("is reached from the begin tally page", async () => {
    const html = renderToStaticMarkup(await BeginTally());
    expect(html).toMatch(/<a [^>]*href="\/begin\/tally\/result"/);
  });
});
