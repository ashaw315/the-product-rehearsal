import { describe, it, expect, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// PM-6-13: the one-choice page on /reach/choose. The visitor picks one of three
// fixed choices; the count goes to reach-choice, which is declared with those three.

vi.mock("@/lib/store", () => ({ tally: async () => ({ total: 0 }) }));

import ReachChoose from "../app/reach/choose/page";
import Reach from "../app/reach/page";
import declared from "../app/collections.json";
import { REACH_CHOICES } from "../app/reach/choices";

describe("the reach one-choice page", () => {
  it("renders the three fixed choices, with exactly one picked on load", () => {
    const html = renderToStaticMarkup(<ReachChoose />);
    expect(html.match(/type="radio"/g)?.length).toBe(3);
    for (const c of REACH_CHOICES) expect(html).toContain(`value="${c.value}"`);
    expect(html.match(/checked=""/g)?.length).toBe(1);
    expect(html).toContain('data-action="main"');
  });

  it("is linked from the Reach page", async () => {
    const html = renderToStaticMarkup(await Reach());
    expect(html).toMatch(/<a [^>]*href="\/reach\/choose"/);
  });

  it("stores the chosen count in reach-choice, a three-choice collection", () => {
    const c = (declared.collections as Record<string, { kind: string; choices?: string[] }>)["reach-choice"];
    expect(c).toMatchObject({ kind: "choice", choices: ["steady", "quick", "careful"] });
  });
});
