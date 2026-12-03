import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// Sprint 7, PM-7-8: /brand/eras compares each era with the one before it and
// lists the words added and removed. The comparison is computed from the three
// statements; nothing is stored. The feature store and motion are mocked.

const tally = vi.fn();
vi.mock("@/lib/store", () => ({ tally: (...args: unknown[]) => tally(...args) }));
vi.mock("../design/motion", () => import("./helpers/motion-stub"));

import BrandEras from "../app/brand/eras/page";
import { RESTATEMENTS, wordChanges } from "../app/brand/eras/restatements";

describe("what changed between eras", () => {
  beforeEach(() => {
    tally.mockReset();
    tally.mockResolvedValue({ total: 0, choices: {} });
  });

  it("lists the words added and removed from Atlas Keel to Harbor Lantern", () => {
    const { added, removed } = wordChanges(RESTATEMENTS[0].statement, RESTATEMENTS[1].statement);
    expect([...added].sort()).toEqual(["for", "harbor", "lantern", "lights", "teams", "that", "the", "way"]);
    expect([...removed].sort()).toEqual(["atlas", "built", "carry", "forward", "keel", "plainly", "stated", "to"]);
  });

  it("lists the words added and removed from Harbor Lantern to Ember Compass", () => {
    const { added, removed } = wordChanges(RESTATEMENTS[1].statement, RESTATEMENTS[2].statement);
    expect([...added].sort()).toEqual(["compass", "ember", "every", "points", "team", "tomorrow", "toward"]);
    expect([...removed].sort()).toEqual(["for", "harbor", "lantern", "lights", "teams", "the", "way"]);
  });

  it("compares words without regard to case or punctuation", () => {
    expect(wordChanges("Hello, World.", "hello world")).toEqual({ added: [], removed: [] });
  });

  it("renders both pairs on the page", async () => {
    const html = renderToStaticMarkup(await BrandEras());
    expect(html).toContain('data-element="brand.eras.changes"');
    expect(html.match(/data-element="brand\.eras\.changes\.pair"/g)?.length).toBe(2);
    expect(html).toContain("Atlas Keel to Harbor Lantern");
    expect(html).toContain("Harbor Lantern to Ember Compass");
  });
});
