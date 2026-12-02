import { describe, it, expect, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// PM-4-13: /begin/tally/result shows the running totals of begin-answers as
// counts only. The store is mocked; nothing reaches a database.

const tallyMock = vi.fn();
vi.mock("@/lib/store", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../lib/store")>()),
  tally: (name: string) => tallyMock(name),
}));

import BeginTallyResult from "../app/begin/tally/result/page";

describe("PM-4-13: the Begin tally result page", () => {
  it("renders the running totals from begin-answers as counts", async () => {
    tallyMock.mockResolvedValue({ total: 7, choices: { "look around": 4, "read the record": 2, "build something": 1 } });
    const html = renderToStaticMarkup(await BeginTallyResult());
    expect(tallyMock).toHaveBeenCalledWith("begin-answers");
    expect(html).toContain('data-element="begin.result.total"');
    expect(html).toContain(">7</p>");
    expect(html).toContain(">look around</span>");
    expect(html).toContain('<span class="mono" style="font-size:2.5rem">4</span>');
    expect(html).toContain('<span class="mono" style="font-size:2.5rem">2</span>');
    expect(html).toContain('<span class="mono" style="font-size:2.5rem">1</span>');
  });

  it("shows zero totals when nothing has been answered", async () => {
    tallyMock.mockResolvedValue({ total: 0, choices: {} });
    const html = renderToStaticMarkup(await BeginTallyResult());
    expect(html).toContain(">0</p>");
    expect(html.match(/font-size:2\.5rem">0</g)).toHaveLength(3);
  });

  it("links back to the tally as its main action, and shows no free text", async () => {
    tallyMock.mockResolvedValue({ total: 0, choices: {} });
    const html = renderToStaticMarkup(await BeginTallyResult());
    const link = html.match(/<a [^>]*>Back to the tally<\/a>/)?.[0] ?? "";
    expect(link).toContain('href="/begin/tally"');
    expect(link).toContain('data-action="main"');
    expect(html).not.toMatch(/<(input|textarea)[\s>]/);
  });
});
