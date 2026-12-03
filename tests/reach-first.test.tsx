import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import declared from "../app/collections.json";

// Sprint 7, PM-7-17 and PM-7-27: /reach/first offers four fixed sections, counted
// in first-look and capped at four; /reach/thanks shows the running count and a
// return to the homepage. The feature store and motion are mocked.

const tally = vi.fn();
vi.mock("@/lib/store", () => ({ tally: (...args: unknown[]) => tally(...args) }));
vi.mock("../design/motion", () => import("./helpers/motion-stub"));

import ReachFirst from "../app/reach/first/page";
import ReachThanks from "../app/reach/thanks/page";
import ReachChoose from "../app/reach/choose/page";

describe("/reach/first", () => {
  beforeEach(() => {
    tally.mockReset();
    tally.mockResolvedValue({ total: 5, choices: { "reach section": 5 } });
  });

  it("renders exactly four fixed choices, each a main action", async () => {
    const html = renderToStaticMarkup(await ReachFirst());
    for (const label of ["Homepage brand card", "Reach section", "Begin flow", "Roadmap"]) expect(html).toContain(label);
    expect((html.match(/data-action="main"/g) ?? []).length).toBe(4);
    expect(html).toContain("Choose first look");
    expect(tally).toHaveBeenCalledWith("first-look");
  });

  it("declares first-look with those four sections, capped at four", () => {
    const c = (declared.collections as Record<string, { kind: string; choices: string[]; cap?: number }>)["first-look"];
    expect(c.kind).toBe("choice");
    expect(c.choices).toHaveLength(4);
    expect(c.cap).toBe(4);
  });

  it("is linked from the one-choice page", async () => {
    tally.mockResolvedValue({ total: 0, choices: {} });
    const html = renderToStaticMarkup(await ReachChoose());
    expect(html).toMatch(/<a[^>]*href="\/reach\/first"[^>]*>/);
  });
});

describe("/reach/thanks", () => {
  beforeEach(() => {
    tally.mockReset();
    tally.mockResolvedValue({ total: 5 });
  });

  it("states the running count of first-look choices", async () => {
    const html = renderToStaticMarkup(await ReachThanks());
    expect(tally).toHaveBeenCalledWith("first-look");
    expect(html).toContain("First-look choices counted so far: 5");
  });

  it("offers one main action back to the homepage", async () => {
    const html = renderToStaticMarkup(await ReachThanks());
    expect(html).toMatch(/<a[^>]*href="\/"[^>]*data-action="main"[^>]*>Return to the homepage<\/a>|<a[^>]*data-action="main"[^>]*href="\/"[^>]*>Return to the homepage<\/a>/);
  });
});
