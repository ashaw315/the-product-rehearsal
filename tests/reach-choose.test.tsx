import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import declared from "../app/collections.json";

// Sprint 7, PM-7-13: /reach/choose offers three fixed choices, counted in the
// reach-choice collection, and is linked from the Reach page. The feature store
// and motion are mocked.

const tally = vi.fn();
vi.mock("@/lib/store", () => ({ tally: (...args: unknown[]) => tally(...args) }));
vi.mock("../design/motion", () => import("./helpers/motion-stub"));

import ReachChoose from "../app/reach/choose/page";
import Reach from "../app/reach/page";

describe("/reach/choose", () => {
  beforeEach(() => {
    tally.mockReset();
    tally.mockResolvedValue({ total: 2, choices: { "read the record": 2, "try the flow": 0, "look at the roadmap": 0 } });
  });

  it("renders the three fixed choices, each a main action", async () => {
    const html = renderToStaticMarkup(await ReachChoose());
    for (const label of ["Read the record", "Try the flow", "Look at the roadmap"]) expect(html).toContain(label);
    expect((html.match(/data-action="main"/g) ?? []).length).toBe(3);
    expect(tally).toHaveBeenCalledWith("reach-choice");
  });

  it("declares reach-choice with exactly those three choices", () => {
    const c = (declared.collections as Record<string, { kind: string; choices: string[] }>)["reach-choice"];
    expect(c.kind).toBe("choice");
    expect(c.choices).toEqual(["read the record", "try the flow", "look at the roadmap"]);
  });

  it("is linked from the Reach page", async () => {
    tally.mockResolvedValue({ total: 0 });
    const html = renderToStaticMarkup(await Reach());
    expect(html).toMatch(/<a[^>]*href="\/reach\/choose"[^>]*>/);
  });
});
