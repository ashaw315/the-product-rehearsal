import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import declared from "../app/collections.json";

// Sprint 2, PM-2-6: the /reach page has one button, Give reach, and shows the
// current count of reach-presses with the words that explain it. The feature
// store is mocked, so nothing here needs a database.

const tally = vi.fn<(name: string) => Promise<{ total: number }>>();
vi.mock("@/lib/store", () => ({ tally: (name: string) => tally(name) }));

import ReachPage from "../app/reach/page";

async function render() {
  return renderToStaticMarkup(await ReachPage());
}

describe("the reach page (PM-2-6)", () => {
  beforeEach(() => {
    tally.mockReset();
  });

  it("shows the current count and what it means", async () => {
    tally.mockResolvedValue({ total: 4321 });
    const html = await render();
    expect(tally).toHaveBeenCalledWith("reach-presses");
    expect(html).toContain("4,321");
    expect(html).toContain("This count is the total reach given so far");
  });

  it("has one main button labelled Give reach and no other form controls", async () => {
    tally.mockResolvedValue({ total: 0 });
    const html = await render();
    const buttons = html.match(/<button\b[^>]*>[^<]*<\/button>/g) ?? [];
    expect(buttons).toHaveLength(1);
    expect(buttons[0]).toContain(">Give reach</button>");
    expect(buttons[0]).toContain('data-action="main"');
    expect(html).not.toMatch(/<input\b|<select\b|<textarea\b|<form\b/i);
  });

  it("shows a dash, not zero, when the count can't be read", async () => {
    tally.mockRejectedValue(new Error("DATABASE_URL is not set"));
    const html = await render();
    expect(html).toContain("—");
    expect(html).toContain(">Give reach</button>");
  });
});

describe("the reach-presses collection (PM-2-6)", () => {
  it("is a count capped at the store's most, so it holds no more than one entry per press", () => {
    const c = (declared.collections as Record<string, { kind: string; cap?: number }>)["reach-presses"];
    expect(c.kind).toBe("count");
    expect(c.cap).toBeGreaterThanOrEqual(1);
    expect(c.cap).toBeLessThanOrEqual(20000);
  });
});
