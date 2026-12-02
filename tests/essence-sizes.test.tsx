import { describe, it, expect } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import TypeLedger from "../app/essence/sizes/page";
import { HOME_ELEMENTS, SIZES, WEIGHTS } from "../app/essence/ink/elements";

// PM-4-12: /essence/sizes lists every type size and weight the homepage uses,
// with how many elements use each one.

describe("PM-4-12: the type and weight ledger", () => {
  it("lists every size the homepage uses, with its value and its count of uses", () => {
    const html = renderToStaticMarkup(TypeLedger());
    const used = new Set(HOME_ELEMENTS.map((e) => e.size));
    for (const name of used) {
      const uses = HOME_ELEMENTS.filter((e) => e.size === name).length;
      expect(html).toContain(`data-element="essence.sizes.size.${name}"`);
      expect(html).toContain(`size <span class="mono">${SIZES[name]}</span>`);
      expect(html).toContain(`used <span class="mono">${uses}</span>`);
    }
  });

  it("lists both weights with their counts of uses", () => {
    const html = renderToStaticMarkup(TypeLedger());
    for (const name of WEIGHTS) {
      const uses = HOME_ELEMENTS.filter((e) => e.weight === name).length;
      expect(html).toContain(`data-element="essence.sizes.weight.${name}"`);
      expect(html).toContain(`<span class="mono">${name}</span>`);
      expect(html).toContain(`used <span class="mono">${uses}</span>`);
    }
  });

  it("links back to the ink ledger", () => {
    const html = renderToStaticMarkup(TypeLedger());
    expect(html).toMatch(/<a[^>]*href="\/essence\/ink"/);
  });
});
