import { describe, it, expect, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// Sprint 5, PM-5-11: /essence/sizes lists the type sizes and weights used on the
// homepage with their counts, and /essence/ink links to it.

vi.mock("@/lib/product-metrics", () => ({
  getAllMetrics: async () => ({
    sprintCount: 5,
    featureCount: 20,
    velocity: 2,
    engagement: 60,
    northStar: 30,
    testsPassing: 10,
  }),
}));

import Sizes from "../app/essence/sizes/page";
import InkLedger from "../app/essence/ink/page";
import { HOMEPAGE_ELEMENTS } from "../app/components/ink-ledger";

describe("the type and weight ledger (PM-5-11)", () => {
  it("lists every type size and weight in use with its count of uses", () => {
    const html = renderToStaticMarkup(<Sizes />);
    const sizes = new Map<string, number>();
    const weights = new Map<string, number>();
    for (const e of HOMEPAGE_ELEMENTS) {
      sizes.set(e.size, (sizes.get(e.size) ?? 0) + 1);
      weights.set(e.weight, (weights.get(e.weight) ?? 0) + 1);
    }
    for (const [size, n] of sizes) expect(html).toContain(`${size}: ${n} ${n === 1 ? "use" : "uses"}`);
    for (const [weight, n] of weights) expect(html).toContain(`>${weight}</span>: ${n} ${n === 1 ? "use" : "uses"}`);
  });

  it("is linked from the ink and sizes ledger", async () => {
    const html = renderToStaticMarkup(await InkLedger());
    expect(html).toContain('href="/essence/sizes"');
  });
});
