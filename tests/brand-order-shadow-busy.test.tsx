import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import declared from "../app/collections.json";

// Sprint 7, PM-7-21, PM-7-22 and PM-7-23: the reading order page, the shadow and
// block key, and the busy scale. Each asks one question, counted in a declared
// collection. The feature store and motion are mocked.

const tally = vi.fn();
vi.mock("@/lib/store", () => ({ tally: (...args: unknown[]) => tally(...args) }));
vi.mock("../design/motion", () => import("./helpers/motion-stub"));

import BrandOrder from "../app/brand/order/page";
import BrandShadow from "../app/brand/shadow/page";
import EssenceBusy from "../app/essence/busy/page";

const declaredChoices = (name: string) => (declared.collections as Record<string, { kind: string; choices: string[] }>)[name];

describe("/brand/order", () => {
  beforeEach(() => {
    tally.mockReset();
    tally.mockResolvedValue({ total: 0, choices: {} });
  });

  it("renders the three elements in reading order with their labels and the question", async () => {
    const html = renderToStaticMarkup(await BrandOrder());
    const at = ["The heading", "The box", "The foundation card"].map((l) => html.indexOf(l));
    expect(at.every((i) => i > -1)).toBe(true);
    expect([...at].sort((a, b) => a - b)).toEqual(at);
    expect(html).toContain("Which did you read first?");
    expect((html.match(/data-action="main"/g) ?? []).length).toBe(3);
  });

  it("links back to the homepage and forward to the shadow key", async () => {
    const html = renderToStaticMarkup(await BrandOrder());
    expect(html).toMatch(/<a[^>]*href="\/"[^>]*>Back to the homepage<\/a>/);
    expect(html).toMatch(/<a[^>]*href="\/brand\/shadow"[^>]*>/);
  });

  it("declares brand-order-first with at most three keys", () => {
    expect(declaredChoices("brand-order-first").choices).toHaveLength(3);
  });
});

describe("/brand/shadow", () => {
  beforeEach(() => {
    tally.mockReset();
    tally.mockResolvedValue({ total: 0, choices: {} });
  });

  it("states the shadow and block rule, names the approved colors and asks the question", async () => {
    const html = renderToStaticMarkup(await BrandShadow());
    expect(html).toContain("no heading carries a shadow, and no block is wider than one line of the heading");
    expect(html.match(/data-element="brand\.shadow\.swatch"/g)).toHaveLength(4);
    for (const name of ["accent", "ink", "ground", "second"]) expect(html).toContain(`>${name}</p>`);
    expect(html).toMatch(/data-action="main"[^>]*>Yes</);
    expect(html).toMatch(/data-action="main"[^>]*>No</);
    expect(tally).toHaveBeenCalledWith("brand-shadow-clear");
  });

  it("declares brand-shadow-clear with two keys", () => {
    expect(declaredChoices("brand-shadow-clear").choices).toEqual(["yes", "no"]);
  });
});

describe("/essence/busy", () => {
  beforeEach(() => {
    tally.mockReset();
    tally.mockResolvedValue({ total: 3, choices: { "2": 2, "4": 1 } });
  });

  it("offers five choices numbered 1 to 5 and shows the total of presses", async () => {
    const html = renderToStaticMarkup(await EssenceBusy());
    expect((html.match(/data-action="main"/g) ?? []).length).toBe(5);
    for (const n of ["1", "2", "3", "4", "5"]) expect(html).toMatch(new RegExp(`data-action="main"[^>]*>${n}<`));
    expect(html).toContain("Presses so far: 3");
    expect(tally).toHaveBeenCalledWith("busy-scale");
  });

  it("links back to the ink ledger", async () => {
    const html = renderToStaticMarkup(await EssenceBusy());
    expect(html).toMatch(/<a[^>]*href="\/essence\/ink"[^>]*>Back to the ink ledger<\/a>/);
  });

  it("declares busy-scale with exactly five keys", () => {
    expect(declaredChoices("busy-scale").choices).toHaveLength(5);
  });
});
