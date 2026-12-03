import { describe, it, expect } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// PM-6-11: the type and weight ledger lists every size and weight the homepage
// uses, with the count of uses. Derived from the element data; no mocks needed.

import TypeLedger from "../app/essence/sizes/page";
import { HOME_ELEMENTS, typeUsage } from "../app/essence/elements";

describe("the type and weight ledger", () => {
  it("lists every type size and font weight in use, with its count of uses", () => {
    const html = renderToStaticMarkup(<TypeLedger />);
    const { sizes, weights } = typeUsage();
    for (const s of sizes) expect(html).toContain(`>${s.value}rem</span>`);
    for (const w of weights) expect(html).toContain(`>${w.value}</span>`);
    const regular = HOME_ELEMENTS.filter((e) => e.fontWeight === 400).length;
    expect(weights.find((w) => w.value === 400)?.count).toBe(regular);
    expect(html).toContain(`${regular} uses`);
  });

  it("is linked back to the ink ledger", () => {
    expect(renderToStaticMarkup(<TypeLedger />)).toMatch(/<a [^>]*href="\/essence\/ink"/);
  });
});
