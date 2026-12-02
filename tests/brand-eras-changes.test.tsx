import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// PM-4-8: /brand/eras compares each era with the one before it and lists the
// words added and removed. The comparison is computed from the statements; the
// store is mocked and nothing is stored.

const tallyMock = vi.fn();
vi.mock("@/lib/store", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../lib/store")>()),
  tally: (name: string) => tallyMock(name),
}));

import BrandEras from "../app/brand/eras/page";
import { BRAND_ERAS } from "../app/brand/eras/eras";
import { wordChanges, wordsOf } from "../app/brand/eras/compare";

describe("PM-4-8: what changed between eras", () => {
  beforeEach(() => {
    tallyMock.mockReset().mockResolvedValue({ total: 0, choices: { yes: 0, no: 0 } });
  });

  it("lists the words that differ between Atlas Keel and Harbor Lantern", () => {
    const { added, removed } = wordChanges(BRAND_ERAS[0].statement, BRAND_ERAS[1].statement);
    expect(added).toEqual(["harbor", "lantern", "considered", "more", "carefully", "each"]);
    expect(removed).toEqual(["atlas", "keel", "stated", "plainly", "every", "single"]);
  });

  it("lists the words that differ between Harbor Lantern and Ember Compass", () => {
    const { added, removed } = wordChanges(BRAND_ERAS[1].statement, BRAND_ERAS[2].statement);
    expect(added).toEqual(["ember", "compass", "built", "every", "to", "use"]);
    expect(removed).toEqual(["harbor", "lantern", "considered", "more", "carefully", "each"]);
  });

  it("compares words without regard to case or punctuation", () => {
    expect(wordsOf("Atlas Keel, stated!")).toEqual(["atlas", "keel", "stated"]);
    expect(wordChanges("One, two.", "ONE three")).toEqual({ added: ["three"], removed: ["two"] });
  });

  it("renders both pairs on the page", async () => {
    const html = renderToStaticMarkup(await BrandEras());
    expect(html).toContain('data-element="brand.eras.changes"');
    expect(html).toContain("Atlas Keel to Harbor Lantern");
    expect(html).toContain("Harbor Lantern to Ember Compass");
    expect(html).toContain("Added: <span");
    expect(html).toContain(">harbor, lantern, considered, more, carefully, each</span>");
    expect(html).toContain(">ember, compass, built, every, to, use</span>");
  });
});
