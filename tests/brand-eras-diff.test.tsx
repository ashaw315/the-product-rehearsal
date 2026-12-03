import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// PM-6-8: the comparison between consecutive Brand eras lists the words added
// and removed. Computed from the statements; the store is mocked for the page.

const tally = vi.fn();
vi.mock("@/lib/store", () => ({ tally: (...args: unknown[]) => tally(...args) }));

import BrandEras from "../app/brand/eras/page";
import { BRAND_ERAS } from "../app/brand/eras-data";
import { wordChanges, words } from "../app/brand/eras-diff";

describe("what changed between eras", () => {
  beforeEach(() => {
    tally.mockReset();
    tally.mockResolvedValue({ total: 0, choices: { yes: 0, no: 0 } });
  });

  it("lists the words that differ between Atlas Keel and Harbor Lantern", () => {
    const { added, removed } = wordChanges(BRAND_ERAS[0].statement, BRAND_ERAS[1].statement);
    expect(added).toEqual(["harbor", "lantern", "warm", "light", "that", "shows", "the", "way", "in"]);
    expect(removed).toEqual(["atlas", "keel", "plain", "line", "for", "every", "visitor", "to", "read"]);
  });

  it("lists the words that differ between Harbor Lantern and Ember Compass", () => {
    const { added, removed } = wordChanges(BRAND_ERAS[1].statement, BRAND_ERAS[2].statement);
    expect(added).toEqual(["ember", "compass", "bright", "heading", "keeps", "every", "choice", "honest"]);
    expect(removed).toEqual(["harbor", "lantern", "warm", "light", "shows", "the", "way", "in"]);
  });

  it("compares words without regard to case or punctuation", () => {
    expect(words("Light, LIGHT. light!")).toEqual(["light", "light", "light"]);
    expect(wordChanges("One, two.", "one TWO three")).toEqual({ added: ["three"], removed: [] });
  });

  it("renders both pairs on the page", async () => {
    const html = renderToStaticMarkup(await BrandEras());
    expect(html).toContain('data-element="brand.eras.change.1"');
    expect(html).toContain('data-element="brand.eras.change.2"');
    expect(html).toContain('data-added="ember"');
    expect(html).toContain('data-removed="atlas"');
  });
});
