import { describe, it, expect, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// PM-8-23: /essence/busy asks how busy the page feels with five steps numbered
// 1 to 5, shows the total of presses, and links back to /essence/ink.

vi.mock("@/lib/store", () => ({ tally: () => Promise.resolve({ total: 9, choices: { "1": 2, "2": 0, "3": 4, "4": 1, "5": 2 } }) }));

import Busy from "../app/essence/busy/page";

describe("PM-8-23: the busy scale", () => {
  it("asks the question and offers five choices numbered 1 to 5", async () => {
    const html = renderToStaticMarkup(await Busy());
    expect(html).toContain("How busy does this page feel?");
    expect(html.match(/data-action="main"/g)).toHaveLength(5);
    for (const n of ["1", "2", "3", "4", "5"]) expect(html).toMatch(new RegExp(`>${n}<`));
  });

  it("shows the total number of presses read from the store", async () => {
    const html = renderToStaticMarkup(await Busy());
    expect(html).toContain("Presses so far: 9");
  });

  it("links back to /essence/ink", async () => {
    const html = renderToStaticMarkup(await Busy());
    expect(html).toContain('href="/essence/ink"');
  });
});
