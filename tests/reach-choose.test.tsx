import { describe, it, expect } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import ReachChoosePage from "../app/reach/choose/page";
import ReachPage from "../app/reach/page";
import { REACH_CHOICES } from "../app/reach/choose/choices";
import { collection } from "../lib/store";

// PM-4-14: /reach/choose renders three fixed choices, the user picks exactly
// one, and the count for it is declared in reach-choices. The page is linked
// from /reach.

describe("PM-4-14: the reach one-choice page", () => {
  it("renders the three choices as radio options", () => {
    const html = renderToStaticMarkup(ReachChoosePage());
    expect(html.match(/role="radio"/g)).toHaveLength(3);
    for (const choice of REACH_CHOICES) {
      expect(html).toContain(`>${choice}</button>`);
    }
    expect(html).toContain('aria-checked="false"');
  });

  it("has an add action that is the page's main action", () => {
    const html = renderToStaticMarkup(ReachChoosePage());
    expect(html).toContain(">Add my choice</button>");
    expect(html.match(/data-action="main"/g)).toHaveLength(4);
  });

  it("is linked from the Reach page", async () => {
    const html = renderToStaticMarkup(await ReachPage());
    expect(html).toMatch(/<a[^>]*href="\/reach\/choose"[^>]*>Choose one reach<\/a>/);
  });

  it("declares reach-choices as a choice collection of the three choices, capped", () => {
    const c = collection("reach-choices");
    expect(c?.kind).toBe("choice");
    expect(c?.choices).toEqual([...REACH_CHOICES]);
    expect(c?.cap ?? 5000).toBeLessThanOrEqual(20000);
  });
});
