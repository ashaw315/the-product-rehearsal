import { describe, it, expect, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// PM-8-42: /essence/features shows getFeatureCount() as the total. The metric is
// mocked. Per-feature bars are not drawn, because the metrics give no list.

vi.mock("@/lib/product-metrics", () => ({ getFeatureCount: () => Promise.resolve(42) }));

import Features from "../app/essence/features/page";

describe("PM-8-42: features in plain view", () => {
  it("shows the total equal to getFeatureCount()", async () => {
    const html = renderToStaticMarkup(await Features());
    expect(html).toContain('data-element="essence.features.total"');
    expect(html).toContain(">42<");
  });
});
