import { describe, it, expect, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// PM-6-23: the shadow and block key states the rule, shows the approved colours
// as named swatches, and asks whether the heading is clear with yes or no.

vi.mock("@/lib/product-metrics", () => ({ getSprintCount: async () => 6 }));

import BrandShadow from "../app/brand/shadow/page";
import { colorTokens } from "../app/brand/colors/tokens";
import declared from "../app/collections.json";

describe("the shadow and block key", () => {
  it("states the rule about shadows and blocks", async () => {
    const html = renderToStaticMarkup(await BrandShadow());
    expect(html).toContain("No heading carries a shadow, and no block is wider than one line of the heading.");
  });

  it("shows each approved colour as a named swatch", async () => {
    const html = renderToStaticMarkup(await BrandShadow());
    for (const t of colorTokens(6)) expect(html).toContain(`data-swatch="${t.name}"`);
  });

  it("asks whether the heading is clear, with yes and no", async () => {
    const html = renderToStaticMarkup(await BrandShadow());
    expect(html).toContain("Is the heading clear?");
    expect(html).toContain('value="yes"');
    expect(html).toContain('value="no"');
  });

  it("keeps brand-shadow-clear to two keys", () => {
    const c = (declared.collections as Record<string, { kind: string; choices?: string[] }>)["brand-shadow-clear"];
    expect(c).toMatchObject({ kind: "choice", choices: ["yes", "no"] });
  });
});
