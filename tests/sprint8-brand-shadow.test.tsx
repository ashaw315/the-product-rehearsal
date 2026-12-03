import { describe, it, expect, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// PM-8-22: /brand/shadow states the shadow and block rule, shows the approved
// colours as named swatches, and asks whether the heading is clear with yes and
// no. The store and sprint count are mocked.

vi.mock("@/lib/store", () => ({ tally: () => Promise.resolve({ total: 0, choices: {} }) }));
vi.mock("@/lib/product-metrics", () => ({ getSprintCount: () => Promise.resolve(8) }));

import Shadow from "../app/brand/shadow/page";

describe("PM-8-22: the shadow and block key", () => {
  it("states the rule about shadows and blocks", async () => {
    const html = renderToStaticMarkup(await Shadow());
    expect(html).toContain("No heading carries a shadow, and no block is wider than one line of the heading.");
  });

  it("shows the approved colours as named swatches", async () => {
    const html = renderToStaticMarkup(await Shadow());
    for (const name of ["Ink", "Accent", "Ground", "Second"]) expect(html).toContain(`>${name}<`);
  });

  it("asks whether the heading is clear, with yes and no", async () => {
    const html = renderToStaticMarkup(await Shadow());
    expect(html).toContain("Is the heading clear?");
    expect(html).toContain(">Yes<");
    expect(html).toContain(">No<");
  });
});
