import { describe, it, expect, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// PM-8-17: /reach/first renders exactly four sections and the Choose first look
// action; the one-choice page links to it. The store is mocked.

vi.mock("@/lib/store", () => ({ tally: () => Promise.resolve({ total: 0, choices: {} }) }));

import FirstLook from "../app/reach/first/page";
import ReachChoose from "../app/reach/choose/page";

describe("PM-8-17: the first look choice page", () => {
  it("renders exactly four sections as choices, with the Choose first look action", async () => {
    const html = renderToStaticMarkup(await FirstLook());
    expect(html.match(/aria-pressed=/g)).toHaveLength(4);
    for (const label of ["The homepage brand card", "The reach section", "The begin flow", "The roadmap"]) {
      expect(html).toContain(label);
    }
    expect(html).toContain("Choose first look");
    expect(html).toContain('data-action="main"');
  });

  it("is linked from the one-choice page", async () => {
    const html = renderToStaticMarkup(await ReachChoose());
    expect(html).toContain('href="/reach/first"');
  });
});
