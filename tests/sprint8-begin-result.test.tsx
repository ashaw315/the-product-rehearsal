import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// PM-8-12: /begin/tally/result renders the running totals from begin-answers as
// counts. The store is mocked; no free text is involved.

const tally = vi.fn();
vi.mock("@/lib/store", () => ({ tally: (...args: unknown[]) => tally(...args) }));

import Result from "../app/begin/tally/result/page";

describe("PM-8-12: the begin tally result page", () => {
  beforeEach(() => {
    tally.mockReset().mockResolvedValue({ total: 9, choices: { "look around": 4, "read the record": 3, "build something": 2 } });
  });

  it("renders the running totals of each choice and the total", async () => {
    const html = renderToStaticMarkup(await Result());
    expect(tally).toHaveBeenCalledWith("begin-answers");
    expect(html).toContain("look around");
    expect(html).toContain(">4<");
    expect(html).toContain(">3<");
    expect(html).toContain(">2<");
    expect(html).toContain(">9<");
  });
});
