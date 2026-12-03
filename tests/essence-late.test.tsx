import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import declared from "../app/collections.json";

// Sprint 7, PM-7-31 to PM-7-35: the done page, the changed summary, the scroll
// map, the I am lost press and the smallest readable heading. The feature store,
// metric function and motion are mocked.

const tally = vi.fn();
const getSprintCount = vi.fn<() => Promise<number>>();
vi.mock("@/lib/store", () => ({ tally: (...args: unknown[]) => tally(...args) }));
vi.mock("@/lib/product-metrics", () => ({ getSprintCount: () => getSprintCount() }));
vi.mock("../design/motion", () => import("./helpers/motion-stub"));

import EssenceDone from "../app/essence/done/page";
import EssenceChanged from "../app/essence/changed/page";
import EssenceMap from "../app/essence/map/page";
import EssenceLost from "../app/essence/lost/page";
import EssenceSizesPick from "../app/essence/sizes/pick/page";
import { HOME_SECTIONS } from "../app/essence/map/sections";
import { SUMMARY } from "../app/essence/changed/summary";

const declaredCollection = (name: string) => (declared.collections as Record<string, { kind: string; choices?: string[]; cap?: number }>)[name];
const countLinks = (html: string) => html.match(/<a\b/g)?.length ?? 0;

describe("/essence/done", () => {
  it("states that the visitor found a next step, with exactly one link to /", () => {
    const html = renderToStaticMarkup(<EssenceDone />);
    expect(html).toContain("You have found a next step.");
    expect(countLinks(html)).toBe(1);
    expect(html).toMatch(/<a[^>]*href="\/"[^>]*>Return to the homepage<\/a>/);
  });
});

describe("/essence/changed", () => {
  beforeEach(() => getSprintCount.mockResolvedValue(7));

  it("shows the sprint number in its heading", async () => {
    const html = renderToStaticMarkup(await EssenceChanged());
    expect(html).toContain("What changed in Sprint 7");
  });

  it("lists at most five lines, each at most twelve words", () => {
    expect(SUMMARY.length).toBeLessThanOrEqual(5);
    for (const line of SUMMARY) expect(line.split(/\s+/).length).toBeLessThanOrEqual(12);
  });

  it("links back to /changelog once", async () => {
    const html = renderToStaticMarkup(await EssenceChanged());
    expect(html.match(/href="\/changelog"/g)).toHaveLength(1);
  });
});

describe("/essence/map", () => {
  it("has one numbered row per homepage section, in order", () => {
    const html = renderToStaticMarkup(<EssenceMap />);
    expect(html.match(/data-element="essence\.map\.row"/g)).toHaveLength(HOME_SECTIONS.length);
    const numbers = [...html.matchAll(/data-element="essence\.map\.number"[^>]*>(\d+)</g)].map((m) => Number(m[1]));
    expect(numbers).toEqual(HOME_SECTIONS.map((_, i) => i + 1));
  });

  it("keeps each row to twelve words or fewer and links to a real homepage anchor", () => {
    // The homepage's sections live in app/page.tsx and the Reach section component.
    const home = ["../app/page.tsx", "../app/components/ReachSection.tsx"]
      .map((f) => readFileSync(resolve(__dirname, f), "utf8"))
      .join("\n");
    for (const s of HOME_SECTIONS) {
      expect(s.text.split(/\s+/).length).toBeLessThanOrEqual(12);
      expect(home).toContain(`id="${s.anchor}"`);
    }
    const html = renderToStaticMarkup(<EssenceMap />);
    for (const s of HOME_SECTIONS) expect(html).toContain(`href="/#${s.anchor}"`);
  });
});

describe("/essence/lost", () => {
  beforeEach(() => tally.mockResolvedValue({ total: 2 }));

  it("shows one button labelled I am lost and no other action", async () => {
    const html = renderToStaticMarkup(await EssenceLost());
    expect(html.match(/<button/g)).toHaveLength(1);
    expect(html).toContain(">I am lost</button>");
    expect(html).toContain('data-element="essence.lost.press.count"');
    expect(tally).toHaveBeenCalledWith("essence-lost");
  });

  it("declares essence-lost capped at 9999", () => {
    expect(declaredCollection("essence-lost").cap).toBe(9999);
  });
});

describe("/essence/sizes/pick", () => {
  it("renders the heading at three labelled sizes and the Choose action", () => {
    const html = renderToStaticMarkup(<EssenceSizesPick />);
    expect(html.match(/data-element="essence\.sizes\.pick\.sample"/g)).toHaveLength(3);
    for (const label of ["Large step", "Medium step", "Small step"]) expect(html).toContain(label);
    expect(html).toMatch(/data-action="main"[^>]*>Choose</);
  });

  it("links to the size steps once and accepts only the three size keys", () => {
    const html = renderToStaticMarkup(<EssenceSizesPick />);
    expect(html.match(/href="\/essence\/sizes\/steps"/g)).toHaveLength(1);
    expect(declaredCollection("essence-size").choices).toEqual(["small", "medium", "large"]);
  });
});
