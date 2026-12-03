import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// PM-6-26: the Eras kept on the page section lists all six eras, oldest first,
// each with its recorded day-one answer. The store is mocked.

const tally = vi.fn();
vi.mock("@/lib/store", () => ({ tally: (...args: unknown[]) => tally(...args) }));

import BrandEras from "../app/brand/eras/page";
import { KEPT_ERAS } from "../app/brand/eras-data";

describe("the eras kept on the page", () => {
  beforeEach(() => {
    tally.mockReset();
    tally.mockResolvedValue({ total: 0, choices: { yes: 0, no: 0 } });
  });

  it("lists the six eras in order, oldest first", async () => {
    const html = renderToStaticMarkup(await BrandEras());
    const names = ["Atlas Keel", "Harbor Lantern", "Ember Compass", "Cedar Meridian", "Juniper Beacon", "Slate Varden"];
    expect(KEPT_ERAS.map((e) => e.name)).toEqual(names);
    const at = names.map((n) => html.indexOf(`<span>${n}</span>`));
    expect(at.every((i) => i > -1)).toBe(true);
    expect([...at].sort((a, b) => a - b)).toEqual(at);
  });

  it("shows a recorded day-one answer, yes or no, for every era", async () => {
    const html = renderToStaticMarkup(await BrandEras());
    const rows = html.match(/Day one: (yes|no)</g) ?? [];
    expect(rows).toHaveLength(6);
    for (const era of KEPT_ERAS) expect(["yes", "no"]).toContain(era.dayOne);
  });

  it("keeps the earlier statements on the page as they were", async () => {
    const html = renderToStaticMarkup(await BrandEras());
    expect(html).toContain("Atlas Keel: one plain line for every visitor to read.");
    expect(html).toContain("Ember Compass: one bright heading that keeps every choice honest.");
  });
});
