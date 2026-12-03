import { describe, it, expect, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// PM-8-44: /reach/key defines heat as engagement and size as reach, shows the live
// engagement and north-star values beside them, and /reach links to it. The
// metrics and store are mocked.

vi.mock("@/lib/product-metrics", () => ({
  getEngagement: () => Promise.resolve(567),
  getNorthStar: () => Promise.resolve(1234),
}));
vi.mock("@/lib/store", () => ({ tally: () => Promise.resolve({ total: 0, choices: {} }) }));

import Key from "../app/reach/key/page";
import Reach from "../app/reach/page";

describe("PM-8-44: the key of heat and size", () => {
  it("states heat is engagement and size is reach, with both live values", async () => {
    const html = renderToStaticMarkup(await Key());
    expect(html).toContain("Heat is engagement and size is reach.");
    expect(html).toContain(">Heat<");
    expect(html).toContain(">Size<");
    expect(html).toContain(">567<");
    expect(html).toContain(">1234<");
  });

  it("is linked from the reach page as a new section", async () => {
    const html = renderToStaticMarkup(await Reach());
    expect(html).toContain('href="/reach/key"');
  });
});
