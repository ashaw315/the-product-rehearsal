import { describe, it, expect } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// Sprint 7, PM-7-11: /essence/sizes lists every type size the homepage uses
// with its count of uses, and every weight, and links back to the ink ledger.
// The page reads no metric and no store, so nothing is mocked but motion.

import { vi } from "vitest";
vi.mock("../design/motion", () => import("./helpers/motion-stub"));

import EssenceSizes from "../app/essence/sizes/page";
import { HOME_ELEMENTS } from "../app/essence/ink/ledger";

describe("/essence/sizes", () => {
  it("lists each homepage type size with its count of uses", () => {
    const html = renderToStaticMarkup(<EssenceSizes />);
    for (const e of HOME_ELEMENTS) expect(html).toContain(e.size);
    expect(html).toMatch(/clamp\(3rem, 8vw, 5rem\)<\/span> · 1 use/);
  });

  it("lists the font weights in use", () => {
    const html = renderToStaticMarkup(<EssenceSizes />);
    expect(html.match(/data-element="essence\.sizes\.weight"/g)).toHaveLength(3);
    expect(html).toContain("Body weight, regular");
  });

  it("links back to the ink ledger", () => {
    const html = renderToStaticMarkup(<EssenceSizes />);
    expect(html).toMatch(/<a[^>]*href="\/essence\/ink"[^>]*>Back to the ink ledger<\/a>/);
  });
});
