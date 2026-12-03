import { describe, it, expect, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// PM-8-26: /essence/sizes/steps lists the three size steps in order, states that
// the card is no larger than the heading, asks the yes or no check, and is
// linked from /essence/sizes. The store is mocked.

vi.mock("@/lib/store", () => ({ tally: () => Promise.resolve({ total: 0, choices: {} }) }));

import Steps from "../app/essence/sizes/steps/page";
import Sizes from "../app/essence/sizes/page";

describe("PM-8-26: the size steps check", () => {
  it("lists heading, box and card in order and states the rule", async () => {
    const html = renderToStaticMarkup(await Steps());
    const at = ["Heading", "Box", "Card"].map((l) => html.indexOf(l));
    expect(at.every((i) => i > -1)).toBe(true);
    expect(at[0]).toBeLessThan(at[1]);
    expect(at[1]).toBeLessThan(at[2]);
    expect(html).toContain("The foundation card is no larger than the heading.");
  });

  it("asks whether the card is the right size, with yes and no", async () => {
    const html = renderToStaticMarkup(await Steps());
    expect(html).toContain("Is the card the right size?");
    expect(html).toContain(">Yes<");
    expect(html).toContain(">No<");
  });

  it("is linked from the sizes ledger", async () => {
    const html = renderToStaticMarkup(<Sizes />);
    expect(html).toContain('href="/essence/sizes/steps"');
  });
});
