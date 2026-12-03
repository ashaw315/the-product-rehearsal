import { describe, it, expect, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// PM-6-16: the brand weight page sizes each era card by the sprints it holds,
// largest first, with the day-one vote as the first entry. getSprintCount() is mocked.

const getSprintCount = vi.fn<() => Promise<number>>();
vi.mock("@/lib/product-metrics", () => ({ getSprintCount: () => getSprintCount() }));

import BrandWeight from "../app/brand/weight/page";
import BrandEras from "../app/brand/eras/page";
import declared from "../app/collections.json";

vi.mock("@/lib/store", () => ({ tally: async () => ({ total: 0, choices: { yes: 0, no: 0 } }) }));

describe("the brand weight page", () => {
  it("sizes each era by its sprints, largest first, with the day-one vote first", async () => {
    getSprintCount.mockResolvedValue(9);
    const html = renderToStaticMarkup(await BrandWeight());
    expect(html.indexOf('data-element="brand.weight.day-one"')).toBeLessThan(html.indexOf('data-element="brand.weight.ember-compass"'));
    const order = [...html.matchAll(/data-element="brand\.weight\.([a-z-]+)"/g)].map((m) => m[1]);
    expect(order).toEqual(["day-one", "ember-compass", "harbor-lantern", "atlas-keel"]);
    const widths = Object.fromEntries(
      [...html.matchAll(/data-element="brand\.weight\.([a-z-]+)" data-width="([\d.]+)"/g)].map((m) => [m[1], Number(m[2])]),
    );
    expect(widths["ember-compass"]).toBe(100);
    expect(widths["harbor-lantern"]).toBeCloseTo(33.33, 1);
    expect(widths["atlas-keel"]).toBeCloseTo(16.67, 1);
  });

  it("offers Size this era for each era, recorded as a count of the chosen era", async () => {
    getSprintCount.mockResolvedValue(9);
    const html = renderToStaticMarkup(await BrandWeight());
    expect(html.match(/Size this era/g)?.length).toBe(3);
    expect(html).toContain('data-action="main"');
  });

  it("is linked from the brand eras page", async () => {
    expect(renderToStaticMarkup(await BrandEras())).toMatch(/<a [^>]*href="\/brand\/weight"/);
  });

  it("declares brand-era-size with the three eras", () => {
    const c = (declared.collections as Record<string, { kind: string; choices?: string[] }>)["brand-era-size"];
    expect(c).toMatchObject({ kind: "choice", choices: ["Atlas Keel", "Harbor Lantern", "Ember Compass"] });
  });
});
