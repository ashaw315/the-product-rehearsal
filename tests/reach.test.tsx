import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// Sprint 5, PM-5-5: the /reach page has one main button, Give reach, and shows
// the reach-presses count. The store is mocked, so no database is needed.

const tally = vi.fn<(name: string) => Promise<{ total: number }>>();
vi.mock("@/lib/store", () => ({ tally: (name: string) => tally(name) }));

import Reach from "../app/reach/page";

describe("the reach page (PM-5-5)", () => {
  beforeEach(() => {
    tally.mockReset();
    tally.mockResolvedValue({ total: 42 });
  });

  it("renders one main button labelled Give reach and no other form controls", async () => {
    const html = renderToStaticMarkup(await Reach());
    expect(html.match(/<button/g)).toHaveLength(1);
    expect(html).toContain(">Give reach</button>");
    expect(html).not.toMatch(/<(input|select|textarea)/);
  });

  it("links to the one-choice page at /reach/choose", async () => {
    const html = renderToStaticMarkup(await Reach());
    expect(html).toContain('href="/reach/choose"');
  });

  it("shows the current count and the words about the total reach", async () => {
    const html = renderToStaticMarkup(await Reach());
    expect(tally).toHaveBeenCalledWith("reach-presses");
    expect(html).toContain(">42</span>");
    expect(html).toContain("This count is the total reach given so far");
  });
});
