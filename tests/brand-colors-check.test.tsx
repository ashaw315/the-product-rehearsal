import { describe, it, expect, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// Sprint 5, PM-5-14: /brand/colors/check renders the four stripes of the palette,
// lets the visitor choose one, and is linked from the colour key page.

vi.mock("@/lib/product-metrics", () => ({ getSprintCount: async () => 5 }));

import ColorCheck from "../app/brand/colors/check/page";
import Colors from "../app/brand/colors/page";

describe("the brand key check (PM-5-14)", () => {
  it("renders all four stripes", async () => {
    const html = renderToStaticMarkup(await ColorCheck());
    for (const label of ["Ground stripe", "Second stripe", "Accent stripe", "Ink stripe"]) {
      expect(html).toContain(`>${label}</span>`);
    }
    expect(html.match(/aria-pressed="false"/g)).toHaveLength(4);
  });

  it("has one main action, choosing a stripe", async () => {
    const html = renderToStaticMarkup(await ColorCheck());
    expect(html.match(/data-action="main"/g)).toHaveLength(1);
    expect(html).toContain(">Choose a stripe</button>");
  });

  it("is linked from the colour key page", async () => {
    const html = renderToStaticMarkup(await Colors());
    expect(html).toContain('href="/brand/colors/check"');
  });
});
