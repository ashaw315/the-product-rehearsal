import { describe, it, expect, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// PM-8-13: /reach/choose renders exactly three choices, and the Reach page links
// to it. The store is mocked.

vi.mock("@/lib/store", () => ({ tally: () => Promise.resolve({ total: 0, choices: {} }) }));

import ReachChoose from "../app/reach/choose/page";
import Reach from "../app/reach/page";

describe("PM-8-13: the reach one-choice page", () => {
  it("renders the three fixed choices, each as a button, with one main action", async () => {
    const html = renderToStaticMarkup(await ReachChoose());
    for (const label of ["The homepage", "The record", "The flow"]) expect(html).toContain(label);
    expect(html.match(/aria-pressed=/g)).toHaveLength(3);
    expect(html.match(/data-action="main"/g)).toHaveLength(1);
  });

  it("is linked from the Reach page", async () => {
    vi.resetModules();
    const html = renderToStaticMarkup(await Reach());
    expect(html).toContain('href="/reach/choose"');
  });
});
