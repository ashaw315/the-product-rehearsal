import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// Sprint 7, PM-7-9: /brand/colors lists every palette token with its name and
// value, and a labelled stripe key. Each swatch can copy its value. The metric
// function and motion are mocked.

const getSprintCount = vi.fn<() => Promise<number>>();
vi.mock("@/lib/product-metrics", () => ({ getSprintCount: () => getSprintCount() }));
vi.mock("../design/motion", () => import("./helpers/motion-stub"));

import BrandColors from "../app/brand/colors/page";
import { eraForSprint } from "../design/eras";

describe("/brand/colors", () => {
  beforeEach(() => {
    getSprintCount.mockReset();
    getSprintCount.mockResolvedValue(6);
  });

  it("lists each palette token with its name and its value", async () => {
    const html = renderToStaticMarkup(await BrandColors());
    const palette = eraForSprint(6).palette;
    const swatches = html.match(/data-element="brand\.colors\.swatch"/g) ?? [];
    expect(swatches).toHaveLength(4);
    for (const [name, value] of Object.entries(palette)) {
      expect(html).toContain(`>${name}</p>`);
      expect(html).toContain(`>${value}</p>`);
    }
  });

  it("shows the stripe pattern as a labelled key with its rhythm", async () => {
    const html = renderToStaticMarkup(await BrandColors());
    expect(html.match(/data-element="brand\.colors\.stripe"/g)).toHaveLength(3);
    expect(html).toContain("Striped bar");
    expect(html).toContain("Thin diagonal stripes");
  });

  it("gives each swatch a copy action with a confirmation slot", async () => {
    const html = renderToStaticMarkup(await BrandColors());
    expect(html.match(/>Copy value<\/button>/g)).toHaveLength(4);
    expect(html.match(/role="status"/g)).toHaveLength(4);
  });
});
