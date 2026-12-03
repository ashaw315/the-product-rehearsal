import { describe, it, expect } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// PM-8-11: /essence/sizes lists every type size and weight the homepage uses,
// each with its count of uses. Both values appear in the render.

import SizesLedger from "../app/essence/sizes/page";
import { HOME_ELEMENTS } from "../app/components/home-elements";

describe("PM-8-11: the type and weight ledger", () => {
  it("lists every size and weight of the homepage with its count of uses", () => {
    const html = renderToStaticMarkup(<SizesLedger />);
    for (const el of HOME_ELEMENTS) {
      expect(html).toContain(el.size);
      expect(html).toContain(el.weight);
    }
    const regular = HOME_ELEMENTS.filter((el) => el.weight === "regular").length;
    expect(html).toContain(`${regular} uses`);
    expect(html).toContain("2.5rem");
  });
});
