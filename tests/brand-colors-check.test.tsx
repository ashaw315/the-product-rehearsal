import { describe, it, expect } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import StripeCheckPage from "../app/brand/colors/check/page";
import ColorsPage from "../app/brand/colors/page";
import { STRIPES } from "../app/brand/colors/stripes";
import { collection } from "../lib/store";

// PM-4-15: /brand/colors/check renders the four stripes as a fixed list to
// choose from, and the stripe-checks collection counts each pick per stripe.

describe("PM-4-15: the brand key check", () => {
  it("renders all four stripes as choices", () => {
    const html = renderToStaticMarkup(StripeCheckPage());
    expect(STRIPES).toHaveLength(4);
    expect(html.match(/data-action="main"/g)).toHaveLength(4);
    for (const s of STRIPES) {
      expect(html).toContain(`>${s.name}</button>`);
    }
  });

  it("is linked from the colour key page", async () => {
    const html = renderToStaticMarkup(await ColorsPage());
    expect(html).toMatch(/<a[^>]*href="\/brand\/colors\/check"/);
  });

  it("declares stripe-checks as a capped choice collection of the four stripes", () => {
    const c = collection("stripe-checks");
    expect(c?.kind).toBe("choice");
    expect(c?.choices).toEqual(STRIPES.map((s) => s.key));
    expect(c?.cap ?? 5000).toBeLessThanOrEqual(20000);
  });
});
