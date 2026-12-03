import { describe, it, expect } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// PM-6-27: the size steps page lists the heading, box and card in order, states
// that the card is no larger than the heading, and asks Is the card the right
// size? with yes and no. The page is linked from /essence/sizes.

import SizeSteps from "../app/essence/sizes/steps/page";
import TypeLedger from "../app/essence/sizes/page";
import declared from "../app/collections.json";

describe("the size steps page", () => {
  it("lists the three steps in order and states the rule", () => {
    const html = renderToStaticMarkup(<SizeSteps />);
    const at = ["Heading", "Box", "Foundation card"].map((l) => html.indexOf(`>${l}</span>`));
    expect(at.every((i) => i > -1)).toBe(true);
    expect([...at].sort((a, b) => a - b)).toEqual(at);
    expect(html).toContain("The foundation card is no larger than the heading.");
  });

  it("asks whether the card is the right size, with yes and no", () => {
    const html = renderToStaticMarkup(<SizeSteps />);
    expect(html).toContain("Is the card the right size?");
    expect(html).toContain("<span>Yes</span>");
    expect(html).toContain("<span>No</span>");
  });

  it("is linked from the type and weight ledger", () => {
    expect(renderToStaticMarkup(<TypeLedger />)).toMatch(/<a [^>]*href="\/essence\/sizes\/steps"/);
  });

  it("keeps size-step-check to two keys", () => {
    const c = (declared.collections as Record<string, { kind: string; choices?: string[] }>)["size-step-check"];
    expect(c).toMatchObject({ kind: "choice", choices: ["yes", "no"] });
  });
});
