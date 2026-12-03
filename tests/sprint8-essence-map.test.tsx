import { describe, it, expect } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// PM-8-33: /essence/map lists one numbered row per homepage section, in page
// order, each row with at most twelve words and a link to the section's anchor.
// Each anchor is an id on the homepage.

import ScrollMap from "../app/essence/map/page";
import { HOME_SECTIONS } from "../app/components/home-sections";

describe("PM-8-33: the scroll map", () => {
  it("has one row per homepage section, numbered sequentially from 1", () => {
    const html = renderToStaticMarkup(<ScrollMap />);
    const rows = [...html.matchAll(/data-element="essence\.map\.row\.(\d+)"/g)].map((m) => Number(m[1]));
    expect(rows).toHaveLength(HOME_SECTIONS.length);
    expect(rows).toEqual(HOME_SECTIONS.map((_, i) => i + 1));
    HOME_SECTIONS.forEach((s, i) => expect(html).toContain(`${i + 1}. ${s.anchor}`));
  });

  it("keeps each row's description to twelve words or fewer", () => {
    for (const s of HOME_SECTIONS) expect(s.line.trim().split(/\s+/).length).toBeLessThanOrEqual(12);
  });

  it("links each row to the matching section anchor on the homepage", async () => {
    const html = renderToStaticMarkup(<ScrollMap />);
    for (const s of HOME_SECTIONS) expect(html).toContain(`href="/#${s.anchor}"`);
    const { default: Home } = await import("../app/page");
    const { vi } = await import("vitest");
    vi.resetModules();
    const home = renderToStaticMarkup(await Home());
    for (const s of HOME_SECTIONS) expect(home).toContain(`id="${s.anchor}"`);
  });
});
