import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// PM-6-5: the reach page. One button adds one to reach-presses; the store is
// mocked, so the count shown is the one the test sets.

const tally = vi.fn();
vi.mock("@/lib/store", () => ({ tally: (...args: unknown[]) => tally(...args) }));

import Reach from "../app/reach/page";
import declared from "../app/collections.json";

describe("the reach page", () => {
  beforeEach(() => {
    tally.mockReset();
  });

  it("has one main button, Give reach, and no other form controls", async () => {
    tally.mockResolvedValue({ total: 7 });
    const html = renderToStaticMarkup(await Reach());
    expect(html.match(/<button/g)?.length).toBe(1);
    expect(html).toContain("Give reach</button>");
    expect(html).toContain('data-action="main"');
    expect(html).not.toMatch(/<input|<select|<textarea|<form/);
    expect(tally).toHaveBeenCalledWith("reach-presses");
  });

  it("shows the current count and the words about it", async () => {
    tally.mockResolvedValue({ total: 7 });
    const html = renderToStaticMarkup(await Reach());
    expect(html).toContain(">7</output>");
    expect(html).toContain("This count is the total reach given so far");
  });

  it("counts presses in reach-presses as a count, capped at 20000 entries", () => {
    const c = (declared.collections as Record<string, { kind: string; cap?: number }>)["reach-presses"];
    expect(c.kind).toBe("count");
    expect(c.cap).toBe(20000);
  });
});
