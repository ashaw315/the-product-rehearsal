import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// PM-4-5: the /reach page has one main button and no other form controls. Its
// count is read from reach-presses, which is a capped count collection. The
// store is mocked; nothing reaches a database.

const tallyMock = vi.fn();
vi.mock("@/lib/store", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../lib/store")>()),
  tally: (name: string) => tallyMock(name),
}));

import ReachPage from "../app/reach/page";
import { collection } from "../lib/store";

describe("PM-4-5: the /reach page", () => {
  beforeEach(() => {
    tallyMock.mockReset();
  });

  it("shows one Give reach button and the stored count", async () => {
    tallyMock.mockResolvedValue({ total: 42 });
    const html = renderToStaticMarkup(await ReachPage());
    expect(tallyMock).toHaveBeenCalledWith("reach-presses");
    expect(html.match(/<button/g)).toHaveLength(1);
    expect(html).toContain(">Give reach</button>");
    expect(html).toContain(">42</span>");
    expect(html).toContain("This count is the total reach given so far");
  });

  it("has no other form controls", async () => {
    tallyMock.mockResolvedValue({ total: 0 });
    const html = renderToStaticMarkup(await ReachPage());
    expect(html).not.toMatch(/<(input|select|textarea|form)[\s>]/);
  });

  it("marks the button as the page's main action", async () => {
    tallyMock.mockResolvedValue({ total: 0 });
    const html = renderToStaticMarkup(await ReachPage());
    expect(html).toContain('data-action="main"');
  });

  it("declares reach-presses as a count collection capped within the limits", () => {
    const c = collection("reach-presses");
    expect(c?.kind).toBe("count");
    expect(c?.cap).toBeGreaterThanOrEqual(1);
    expect(c?.cap).toBeLessThanOrEqual(20000);
  });
});
