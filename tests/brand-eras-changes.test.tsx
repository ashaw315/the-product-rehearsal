import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// Sprint 5, PM-5-8: the Brand eras page compares each era with the one before
// it, listing the words added and removed. The comparison is computed from the
// statements; the store is mocked because the page also shows the day-one vote.

const tally = vi.fn<(name: string) => Promise<{ total: number; choices?: Record<string, number> }>>();
vi.mock("@/lib/store", () => ({ tally: (name: string) => tally(name) }));

import BrandEras from "../app/brand/eras/page";
import { wordChanges, RESTATEMENTS } from "../app/components/brand-eras";

describe("what changed between eras (PM-5-8)", () => {
  beforeEach(() => {
    tally.mockReset();
    tally.mockResolvedValue({ total: 0, choices: {} });
  });

  it("lists the words that differ between Atlas Keel and Harbor Lantern", () => {
    const { added, removed } = wordChanges(RESTATEMENTS[0].statement, RESTATEMENTS[1].statement);
    expect(added).toEqual(["harbor", "lantern", "second", "warm", "steady", "visitors"]);
    expect(removed).toEqual(["atlas", "keel", "first", "plain", "square", "everyone"]);
  });

  it("lists the words that differ between Harbor Lantern and Ember Compass", () => {
    const { added, removed } = wordChanges(RESTATEMENTS[1].statement, RESTATEMENTS[2].statement);
    expect(added).toEqual(["ember", "compass", "third", "bold", "direct", "readers"]);
    expect(removed).toEqual(["harbor", "lantern", "second", "warm", "steady", "visitors"]);
  });

  it("compares without regard to case or punctuation", () => {
    expect(wordChanges("Plain, SQUARE.", "plain square")).toEqual({ added: [], removed: [] });
  });

  it("renders the comparison section on the page for both pairs", async () => {
    const html = renderToStaticMarkup(await BrandEras());
    expect(html).toContain('data-element="brand.eras.changes"');
    expect(html).toContain("Atlas Keel to Harbor Lantern");
    expect(html).toContain("Harbor Lantern to Ember Compass");
    expect(html).toContain(">harbor</span>");
    expect(html).toContain(">ember</span>");
  });
});
