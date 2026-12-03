import { describe, it, expect, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// PM-8-40: /brand/era-count shows getSprintCount() as the total, one line per era
// with its sprints, and /brand/eras links to it as a new section. The metrics and
// store are mocked.

vi.mock("@/lib/product-metrics", () => ({ getSprintCount: () => Promise.resolve(8) }));
vi.mock("@/lib/store", () => ({ tally: () => Promise.resolve({ total: 0, choices: {} }) }));

import EraCount from "../app/brand/era-count/page";
import BrandEras from "../app/brand/eras/page";

describe("PM-8-40: eras with sprint counts", () => {
  it("shows the total equal to getSprintCount()", async () => {
    const html = renderToStaticMarkup(await EraCount());
    expect(html).toContain('data-element="brand.era-count.total"');
    expect(html).toContain("Total sprints: 8");
  });

  it("sets the largest era at the largest size and gives each era its own line", async () => {
    const html = renderToStaticMarkup(await EraCount());
    expect(html.match(/data-era="/g)).toHaveLength(13);
    expect(html).toMatch(/data-era="Foundation"[^>]*font-size:3\.00rem/);
    expect(html).toMatch(/data-era="Refinement"[^>]*font-size:3\.00rem/);
    expect(html).toMatch(/data-era="Scale"[^>]*font-size:1\.00rem/);
  });

  it("is linked from the brand eras page as a new section", async () => {
    const html = renderToStaticMarkup(await BrandEras());
    expect(html).toContain('href="/brand/era-count"');
    expect(html).toContain('data-element="brand.eras.count-link"');
  });
});
