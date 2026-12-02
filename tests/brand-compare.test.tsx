import { describe, it, expect, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// Sprint 3, PM-3-9: the comparison between consecutive Brand eras lists the
// words added and removed. It is computed from the three statements, so the
// tests use the real statements and need no store.

vi.mock("@/lib/store", () => ({ tally: () => Promise.resolve({ total: 0, choices: { yes: 0, no: 0 } }) }));
vi.mock("@/lib/store-client", () => ({
  send: vi.fn(() => Promise.resolve({ total: 0, choices: { yes: 0, no: 0 } })),
  read: vi.fn(() => Promise.resolve({ total: 0, choices: { yes: 0, no: 0 } })),
}));

import { wordChanges, wordsOf } from "../app/brand/eras/compare";
import { BRAND_ERAS } from "../app/brand/eras/statements";
import Eras from "../app/brand/eras/page";

describe("the word changes between eras (PM-3-9)", () => {
  it("lists the words added and removed from Atlas Keel to Harbor Lantern", () => {
    const changes = wordChanges(BRAND_ERAS[0].statement, BRAND_ERAS[1].statement);
    expect(changes.added).toEqual(["harbor", "lantern", "shown", "guiding", "visitor", "home"]);
    expect(changes.removed).toEqual(["atlas", "keel", "stated", "built", "for", "team"]);
  });

  it("lists the words added and removed from Harbor Lantern to Ember Compass", () => {
    const changes = wordChanges(BRAND_ERAS[1].statement, BRAND_ERAS[2].statement);
    expect(changes.added).toEqual(["ember", "compass", "pointed", "forward", "for", "what", "comes", "next"]);
    expect(changes.removed).toEqual(["harbor", "lantern", "shown", "plainly", "guiding", "every", "visitor", "home"]);
  });

  it("compares words without regard to case or punctuation", () => {
    expect(wordsOf("Atlas Keel: one, PRODUCT!")).toEqual(["atlas", "keel", "one", "product"]);
    expect(wordChanges("Plain words here.", "plain WORDS, here")).toEqual({ added: [], removed: [] });
  });

  it("lists each changed word once", () => {
    expect(wordChanges("a", "b b b").added).toEqual(["b"]);
  });

  it("renders both pairs in the page's comparison, with the added words marked in accent", async () => {
    const html = renderToStaticMarkup(await Eras());
    expect(html).toContain('data-element="brand.eras.changes"');
    expect(html).toContain("Harbor Lantern, from Atlas Keel");
    expect(html).toContain("Ember Compass, from Harbor Lantern");
    expect(html).toContain('<span style="color:var(--era-accent)">harbor, lantern, shown, guiding, visitor, home</span>');
  });
});
