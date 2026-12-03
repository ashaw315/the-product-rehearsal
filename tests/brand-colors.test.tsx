import { describe, it, expect, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// Sprint 5, PM-5-9: the /brand/colors page lists every palette token with its
// name and value, shows the stripe key, and gives each swatch a copy button.

vi.mock("@/lib/product-metrics", () => ({ getSprintCount: async () => 5 }));

import BrandColors from "../app/brand/colors/page";
import { eraForSprint } from "../design";

describe("the colour key page (PM-5-9)", () => {
  it("lists each palette token with its name and value", async () => {
    const html = renderToStaticMarkup(await BrandColors());
    const { palette } = eraForSprint(5);
    for (const [name, value] of Object.entries(palette)) {
      const row = html.slice(html.indexOf(`data-element="brand.colors.${name}"`));
      expect(row).toContain(`>${name}</span>`);
      expect(row).toContain(value);
    }
  });

  it("shows the stripe key with a plain description of its rhythm", async () => {
    const html = renderToStaticMarkup(await BrandColors());
    expect(html).toContain("Stripe key");
    expect(html).toContain("10 pixels each, at 45 degrees");
  });

  it("gives every swatch a copy button", async () => {
    const html = renderToStaticMarkup(await BrandColors());
    expect(html.match(/data-action="main"/g)).toHaveLength(4);
    expect(html).toContain(">Copy</button>");
  });
});
