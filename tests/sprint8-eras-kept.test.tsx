import { describe, it, expect, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// PM-8-25: /brand/eras keeps every era on the page, oldest first, each with its
// day-one answer. The store is mocked.

vi.mock("@/lib/store", () => ({ tally: () => Promise.resolve({ total: 0, choices: {} }) }));

import BrandEras from "../app/brand/eras/page";

const NAMES = ["Atlas Keel", "Harbor Lantern", "Ember Compass", "Cedar Meridian", "Juniper Beacon", "Slate Varden"];

describe("PM-8-25: the eras kept on the page", () => {
  it("lists the six eras in order under the heading", async () => {
    const html = renderToStaticMarkup(await BrandEras());
    const section = html.slice(html.indexOf('data-element="brand.eras.kept"'), html.indexOf('data-element="brand.eras.changes"'));
    expect(section).toContain("Eras kept on the page");
    const at = NAMES.map((n) => section.indexOf(`>${n}<`));
    expect(at.every((i) => i > -1)).toBe(true);
    for (let i = 1; i < at.length; i++) expect(at[i - 1]).toBeLessThan(at[i]);
  });

  it("gives every era a yes or no day-one answer", async () => {
    const html = renderToStaticMarkup(await BrandEras());
    const answers = [...html.matchAll(/Day-one answer: (yes|no)</g)].map((m) => m[1]);
    expect(answers).toHaveLength(NAMES.length);
    for (const n of NAMES) expect(["yes", "no"]).toContain(
      (await import("../app/components/eras")).DAY_ONE_RECORD[n],
    );
  });
});
