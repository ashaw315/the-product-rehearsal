import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// Sprint 7, PM-7-12: /begin/tally/result shows the running totals as counts,
// with the closing total, and links back to the tally. The feature store and
// motion are mocked.

const tally = vi.fn();
vi.mock("@/lib/store", () => ({ tally: (...args: unknown[]) => tally(...args) }));
vi.mock("../design/motion", () => import("./helpers/motion-stub"));

import BeginTallyResult from "../app/begin/tally/result/page";
import BeginTally from "../app/begin/tally/page";

describe("/begin/tally/result", () => {
  beforeEach(() => {
    tally.mockReset();
    tally.mockResolvedValue({ total: 6, choices: { "look around": 3, "read the record": 2, "build something": 1 } });
  });

  it("renders the running totals and the closing total", async () => {
    const html = renderToStaticMarkup(await BeginTallyResult());
    expect(html.match(/data-element="begin\.tally\.result\.count"/g)).toHaveLength(3);
    expect(html).toContain("Look around");
    expect(html).toContain("Read the record");
    expect(html).toContain("Build something");
    expect(html).toMatch(/data-element="begin\.tally\.result\.total"[\s\S]*>6</);
    expect(tally).toHaveBeenCalledWith("begin-choices");
  });

  it("links back to the tally", async () => {
    const html = renderToStaticMarkup(await BeginTallyResult());
    expect(html).toMatch(/<a[^>]*href="\/begin\/tally"[^>]*>Back to the tally<\/a>/);
  });

  it("is reached from the Begin tally page", async () => {
    const html = renderToStaticMarkup(await BeginTally());
    expect(html).toMatch(/<a[^>]*href="\/begin\/tally\/result"[^>]*>See the running totals<\/a>/);
  });
});
