import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// PM-8-5: /reach has one main button, Give reach, and shows the stored count.
// The reach-presses collection is declared as a count with a cap. The store is mocked.

const tally = vi.fn();
vi.mock("@/lib/store", () => ({ tally: (...args: unknown[]) => tally(...args) }));

import Reach from "../app/reach/page";
import declared from "../app/collections.json";

describe("PM-8-5: the reach page", () => {
  beforeEach(() => {
    tally.mockReset().mockResolvedValue({ total: 42 });
  });

  it("renders one Give reach button, the current count and the sentence about it", async () => {
    const html = renderToStaticMarkup(await Reach());
    expect(tally).toHaveBeenCalledWith("reach-presses");
    expect(html.match(/data-action="main"/g)).toHaveLength(1);
    expect(html).toContain(">Give reach<");
    expect(html).toContain(">42<");
    expect(html).toContain("This count is the total reach given so far");
    expect(html).not.toMatch(/<(input|select|textarea|form)[\s>]/);
  });

  it("declares reach-presses as a capped count", () => {
    const c = (declared.collections as Record<string, { kind: string; cap?: number }>)["reach-presses"];
    expect(c.kind).toBe("count");
    expect(c.cap).toBeGreaterThan(0);
    expect(c.cap).toBeLessThanOrEqual(20000);
  });
});
