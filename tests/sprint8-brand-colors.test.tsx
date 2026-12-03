import { describe, it, expect, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// PM-8-9: /brand/colors lists every palette token with its name and value, and
// the stripe as a labelled key. The sprint count is mocked.

vi.mock("@/lib/product-metrics", () => ({ getSprintCount: () => Promise.resolve(8) }));

import BrandColors from "../app/brand/colors/page";
import { eraForSprint, eraVars } from "../design";

describe("PM-8-9: the colour and stripe key", () => {
  it("lists each palette token with its name and its value", async () => {
    const html = renderToStaticMarkup(await BrandColors());
    const vars = eraVars(eraForSprint(8));
    for (const token of ["--era-ground", "--era-ink", "--era-accent", "--era-second", "--era-fill"]) {
      expect(html).toContain(token);
      expect(html).toContain(vars[token]);
    }
  });

  it("shows the stripe key with a plain description of its rhythm", async () => {
    const html = renderToStaticMarkup(await BrandColors());
    expect(html).toContain("repeating-linear-gradient(-45deg");
    expect(html).toContain("ten pixels");
  });

  it("gives every swatch one main action, Copy", async () => {
    const full = renderToStaticMarkup(await BrandColors());
    // Only the palette's swatches are counted here; later sections add their own actions.
    const html = full.slice(0, full.indexOf('data-element="brand.colors.stripe"'));
    expect(html.match(/data-action="main"/g)).toHaveLength(5);
    expect(html).toContain(">Copy<");
  });
});
