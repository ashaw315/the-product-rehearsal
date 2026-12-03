import { describe, it, expect, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// PM-8-24: /reach/quiet shows the plain reading in one column with both choices,
// and /reach/choose links to it. The store is mocked.

vi.mock("@/lib/store", () => ({ tally: () => Promise.resolve({ total: 0, choices: {} }) }));

import Quiet from "../app/reach/quiet/page";
import ReachChoose from "../app/reach/choose/page";

describe("PM-8-24: the quiet reading page", () => {
  it("shows the plain reading text and both choices, with no block or shadow", async () => {
    const html = renderToStaticMarkup(await Quiet());
    expect(html).toContain("This page is the product&#x27;s record, built in public.");
    expect(html).toContain("Keep reading");
    expect(html).toContain("Go back");
    // The reading lines carry no block and no shadow; only the choice buttons are styled.
    const lines = html.slice(0, html.indexOf("Keep reading")).match(/<p[^>]*>/g) ?? [];
    expect(lines).toHaveLength(3);
    for (const tag of lines) expect(tag).not.toMatch(/box-shadow|border|background/);
  });

  it("is linked from the one-choice page", async () => {
    const html = renderToStaticMarkup(await ReachChoose());
    expect(html).toContain('href="/reach/quiet"');
  });
});
