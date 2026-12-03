import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// Sprint 7, PM-7-6: /brand/eras lists the three restatements oldest first, each
// exactly ten words and beginning with its era name, and offers the day-one
// vote. The counts are read from the feature store on every render.

const tally = vi.fn();
vi.mock("@/lib/store", () => ({ tally: (...args: unknown[]) => tally(...args) }));
vi.mock("../design/motion", () => import("./helpers/motion-stub"));

import BrandEras from "../app/brand/eras/page";
import { RESTATEMENTS } from "../app/brand/eras/restatements";

describe("/brand/eras", () => {
  beforeEach(() => {
    tally.mockReset();
    tally.mockResolvedValue({ total: 4, choices: { yes: 3, no: 1 } });
  });

  it("renders the three eras in order, oldest first", async () => {
    const html = renderToStaticMarkup(await BrandEras());
    const at = ["Atlas Keel", "Harbor Lantern", "Ember Compass"].map((n) => html.indexOf(`${n}:`));
    expect(at.every((i) => i > -1)).toBe(true);
    expect([...at].sort((a, b) => a - b)).toEqual(at);
  });

  it("gives each statement exactly ten words, beginning with its era name", () => {
    for (const r of RESTATEMENTS) {
      expect(r.statement.split(/\s+/)).toHaveLength(10);
      expect(r.statement.startsWith(r.name)).toBe(true);
    }
  });

  it("offers yes and no, and shows the stored day-one counts", async () => {
    const html = renderToStaticMarkup(await BrandEras());
    expect(tally).toHaveBeenCalledWith("day-one-answers");
    expect(html).toMatch(/data-action="main"[^>]*>Yes</);
    expect(html).toMatch(/data-action="main"[^>]*>No</);
    expect(html).toMatch(/<span class="mono"[^>]*>3<\/span>/);
    expect(html).toMatch(/<span class="mono"[^>]*>1<\/span>/);
  });
});
