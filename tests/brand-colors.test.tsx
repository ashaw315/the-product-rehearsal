import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// Sprint 3, PM-3-10: /brand/colors names the palette tokens with their values,
// shows the stripe pattern as a labelled key, and gives each swatch a copy
// action. The values come from the current era's palette, and the metric
// function is mocked, so nothing needs a database or a browser.

const getSprintCount = vi.fn<() => Promise<number>>();
vi.mock("@/lib/product-metrics", () => ({ getSprintCount: () => getSprintCount() }));

import Colors from "../app/brand/colors/page";
import { eraForSprint } from "../design";

const render = async () => renderToStaticMarkup(await Colors());

describe("the colour and stripe key (PM-3-10)", () => {
  beforeEach(() => {
    getSprintCount.mockReset().mockResolvedValue(3);
  });

  it("gives every swatch a name and a value taken from the current era's palette", async () => {
    const html = await render();
    const palette = eraForSprint(3).palette;
    const swatches: [string, string][] = [
      ["Ground", palette.ground],
      ["Ink", palette.ink],
      ["Accent", palette.accent],
      ["Second", palette.second],
    ];
    for (const [name, value] of swatches) {
      expect(html).toContain(`>${name}</p>`);
      expect(html).toContain(`>${value}</p>`);
    }
    expect(html.match(/data-element="brand\.colors\.(ground|ink|accent|second)"/g)).toHaveLength(4);
  });

  it("gives each swatch its own copy action, marked as the main action", async () => {
    const html = await render();
    expect(html.match(/data-action="main"/g)).toHaveLength(4);
    expect(html.match(/>Copy<\/button>/g)).toHaveLength(4);
  });

  it("shows the stripe pattern as a labelled key with a plain description of its rhythm", async () => {
    const html = await render();
    expect(html).toContain('data-element="brand.colors.stripes"');
    expect(html).toContain(">Stripes</dt>");
    expect(html).toContain("Diagonal bands at 45 degrees: ten pixels of ground, then ten of second");
  });

  it("reads the era's palette for the current sprint", async () => {
    await render();
    expect(getSprintCount).toHaveBeenCalled();
  });
});
