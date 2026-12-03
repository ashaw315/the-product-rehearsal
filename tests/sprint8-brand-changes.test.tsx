import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// PM-8-8: each pair of consecutive eras lists the words added and removed. The
// lists are checked against words worked out from the statements by hand.

const tally = vi.fn();
vi.mock("@/lib/store", () => ({ tally: (...args: unknown[]) => tally(...args) }));

import BrandEras from "../app/brand/eras/page";
import { diffWords, BRAND_ERAS } from "../app/components/eras";

describe("PM-8-8: what changed between eras", () => {
  beforeEach(() => {
    tally.mockReset().mockResolvedValue({ total: 0, choices: {} });
  });

  it("lists the words that differ between Atlas Keel and Harbor Lantern", () => {
    const d = diffWords(BRAND_ERAS[0].statement, BRAND_ERAS[1].statement);
    expect(d.added).toEqual(["harbor", "lantern", "guides", "visitors", "toward", "in", "plain", "view"]);
    expect(d.removed).toEqual(["atlas", "keel", "holds", "product", "steady", "while", "grows"]);
  });

  it("lists the words that differ between Harbor Lantern and Ember Compass", () => {
    const d = diffWords(BRAND_ERAS[1].statement, BRAND_ERAS[2].statement);
    expect(d.added).toEqual(["ember", "compass", "points", "brand", "its", "next", "sprint", "warmly"]);
    expect(d.removed).toEqual(["harbor", "lantern", "guides", "visitors", "record", "in", "plain", "view"]);
  });

  it("ignores case and punctuation", () => {
    expect(diffWords("Keel, holds!", "keel HOLDS")).toEqual({ added: [], removed: [] });
  });

  it("renders one comparison row per pair of consecutive eras", async () => {
    const html = renderToStaticMarkup(await BrandEras());
    expect(html).toContain('data-element="brand.eras.change.1"');
    expect(html).toContain('data-element="brand.eras.change.2"');
    expect(html).toContain("Harbor Lantern compared with Atlas Keel");
    expect(html).toContain("Ember Compass compared with Harbor Lantern");
  });
});
