import { describe, it, expect, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// PM-6-14: the stripe check on /brand/colors/check. The four stripes render,
// the visitor chooses one, and colors-stripe-check is capped in its choices.

vi.mock("@/lib/product-metrics", () => ({ getSprintCount: async () => 6 }));

import Check from "../app/brand/colors/check/page";
import Colors from "../app/brand/colors/page";
import declared from "../app/collections.json";

describe("the stripe key check", () => {
  it("renders all four stripes and one choice for each", () => {
    const html = renderToStaticMarkup(<Check />);
    for (const n of [1, 2, 3, 4]) expect(html).toContain(`data-stripe="stripe-${n}"`);
    expect(html.match(/type="radio"/g)?.length).toBe(4);
    expect(html).toContain('data-action="main"');
  });

  it("is linked from the colour key page", async () => {
    expect(renderToStaticMarkup(await Colors())).toMatch(/<a [^>]*href="\/brand\/colors\/check"/);
  });

  it("counts choices in colors-stripe-check, which holds four stripes", () => {
    const c = (declared.collections as Record<string, { kind: string; choices?: string[] }>)["colors-stripe-check"];
    expect(c).toMatchObject({ kind: "choice", choices: ["stripe-1", "stripe-2", "stripe-3", "stripe-4"] });
  });
});
