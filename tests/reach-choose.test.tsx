import { describe, it, expect } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import ReachChoose from "../app/reach/choose/page";

// Sprint 5, PM-5-13: /reach/choose renders three fixed choices, the visitor picks
// exactly one, and the press is the page's main action. The page itself reads no
// store, so no mock is needed; the reach page is checked for its link to here.

describe("the reach choose page (PM-5-13)", () => {
  it("renders the three fixed choices", () => {
    const html = renderToStaticMarkup(<ReachChoose />);
    for (const label of ["Visit", "Read", "Build"]) {
      expect(html).toContain(`>${label}</span>`);
    }
    expect(html.match(/aria-pressed="false"/g)).toHaveLength(3);
  });

  it("has one main action, the Choose button", () => {
    const html = renderToStaticMarkup(<ReachChoose />);
    expect(html.match(/data-action="main"/g)).toHaveLength(1);
    expect(html).toContain(">Choose</button>");
  });

  it("the Choose button is pressable on first load, before any choice is picked", () => {
    const html = renderToStaticMarkup(<ReachChoose />);
    const button = html.match(/<button[^>]*data-action="main"[^>]*>/)?.[0] ?? "";
    expect(button).not.toContain("disabled");
  });
});
