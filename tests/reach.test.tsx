import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// Sprint 3, PM-3-5: the /reach page has one button, Give reach, and shows the
// reach-presses count beneath it. The store is mocked, so nothing needs a
// database or a browser.

const tally = vi.fn();
vi.mock("@/lib/store", () => ({ tally: (name: string) => tally(name) }));
vi.mock("@/lib/store-client", () => ({
  send: vi.fn(() => Promise.resolve({ total: 0 })),
  read: vi.fn(() => Promise.resolve({ total: 0 })),
}));

import Reach from "../app/reach/page";
import declared from "../app/collections.json";

const render = async () => renderToStaticMarkup(await Reach());

describe("the reach page (PM-3-5)", () => {
  beforeEach(() => {
    tally.mockReset();
  });

  it("reads the reach-presses count on each render and shows it", async () => {
    tally.mockResolvedValue({ total: 42 });
    const html = await render();
    expect(tally).toHaveBeenCalledWith("reach-presses");
    expect(html).toContain('data-element="reach.count"');
    expect(html).toContain(">42</p>");
  });

  it("has one main button labelled Give reach and no other form controls", async () => {
    tally.mockResolvedValue({ total: 0 });
    const html = await render();
    expect(html.match(/<button/g)).toHaveLength(1);
    expect(html).toContain(">Give reach</button>");
    expect(html).toContain('data-action="main"');
    expect(html).not.toMatch(/<input|<select|<textarea|<form/);
  });

  it("explains what the count is", async () => {
    tally.mockResolvedValue({ total: 0 });
    expect(await render()).toContain("This count is the total reach given so far");
  });

  it("shows a dash rather than a false count when the store can't be read", async () => {
    tally.mockRejectedValue(new Error("DATABASE_URL is not set"));
    const html = await render();
    expect(html).toContain('data-element="reach.count"');
    expect(html).toContain(">—</p>");
  });

  it("declares reach-presses as a count, capped at the store's maximum of 20000 entries", () => {
    const c = (declared.collections as Record<string, { kind: string; cap?: number }>)["reach-presses"];
    expect(c.kind).toBe("count");
    expect(c.cap).toBe(20000);
    expect(c.cap!).toBeLessThanOrEqual(1000000);
  });
});
