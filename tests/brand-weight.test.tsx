import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import declared from "../app/collections.json";

// Sprint 7, PM-7-16: /brand/weight sizes each era by the sprints it holds,
// largest first, with the day-one vote as the first entry. The sprint count is
// read from getSprintCount(). The store, metrics and motion are mocked.

const tally = vi.fn();
const getSprintCount = vi.fn<() => Promise<number>>();
vi.mock("@/lib/store", () => ({ tally: (...args: unknown[]) => tally(...args) }));
vi.mock("@/lib/product-metrics", () => ({ getSprintCount: () => getSprintCount() }));
vi.mock("../design/motion", () => import("./helpers/motion-stub"));

import BrandWeight from "../app/brand/weight/page";
import BrandEras from "../app/brand/eras/page";
import { sprintsHeld } from "../app/brand/weight/held";
import { ERAS } from "../design/eras";

describe("/brand/weight", () => {
  beforeEach(() => {
    tally.mockReset();
    getSprintCount.mockReset();
    getSprintCount.mockResolvedValue(6);
    tally.mockImplementation(async (name: string) =>
      name === "day-one-answers" ? { total: 4, choices: { yes: 3, no: 1 } } : { total: 0, choices: {} },
    );
  });

  it("sizes each era by the sprints it holds, the largest at 100 percent, largest first", async () => {
    const html = renderToStaticMarkup(await BrandWeight());
    const widths = [...html.matchAll(/data-element="brand\.weight\.eras\.bar" data-width="(\d+)"/g)].map((m) => Number(m[1]));
    expect(widths).toHaveLength(ERAS.length);
    expect(widths[0]).toBe(100);
    expect(widths[1]).toBe(50);
    expect(widths.slice(2).every((w) => w === 0)).toBe(true);
    expect(html.indexOf("Foundation")).toBeLessThan(html.indexOf("Refinement"));
    expect(getSprintCount).toHaveBeenCalled();
  });

  it("shows the day-one vote first, unaltered", async () => {
    const html = renderToStaticMarkup(await BrandWeight());
    expect(html.indexOf('data-element="brand.weight.vote"')).toBeLessThan(html.indexOf('data-element="brand.weight.eras"'));
    expect(html).toContain("Day-one vote: yes 3, no 1");
  });

  it("has the Size this era action", async () => {
    const html = renderToStaticMarkup(await BrandWeight());
    expect(html).toMatch(/data-action="main"[^>]*>Size this era</);
  });

  it("counts sprints held within each era's range", () => {
    const first = { sprints: [1, 4] as [number, number] };
    expect(sprintsHeld(first, 0)).toBe(0);
    expect(sprintsHeld(first, 2)).toBe(2);
    expect(sprintsHeld(first, 9)).toBe(4);
  });

  it("declares era-size with the thirteen era names", () => {
    const c = (declared.collections as Record<string, { kind: string; choices: string[] }>)["era-size"];
    expect(c.kind).toBe("choice");
    expect(c.choices).toEqual(ERAS.map((e) => e.name));
  });

  it("is linked from the brand eras page", async () => {
    const html = renderToStaticMarkup(await BrandEras());
    expect(html).toMatch(/<a[^>]*href="\/brand\/weight"[^>]*>/);
  });
});
