import { describe, it, expect, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// PM-8-14: /brand/colors/check renders all four stripes, and the colour key links
// to it. The store and the sprint count are mocked.

vi.mock("@/lib/store", () => ({ tally: () => Promise.resolve({ total: 0, choices: {} }) }));
vi.mock("@/lib/product-metrics", () => ({ getSprintCount: () => Promise.resolve(8) }));

import StripeCheck from "../app/brand/colors/check/page";
import Colors from "../app/brand/colors/page";

describe("PM-8-14: the brand key check", () => {
  it("renders all four stripes, each with its meaning, and one main action", async () => {
    const html = renderToStaticMarkup(await StripeCheck());
    for (const label of ["Accent stripe", "Ink stripe", "Ground stripe", "Second stripe"]) expect(html).toContain(label);
    expect(html.match(/aria-pressed=/g)).toHaveLength(4);
    expect(html.match(/data-action="main"/g)).toHaveLength(1);
  });

  it("is linked from the colour key page", async () => {
    const html = renderToStaticMarkup(await Colors());
    expect(html).toContain('href="/brand/colors/check"');
  });
});
