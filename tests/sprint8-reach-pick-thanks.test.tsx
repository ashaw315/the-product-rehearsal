import { describe, it, expect, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// PM-8-45: /reach/pick/thanks states, in one sentence, how many visitors chose the
// pick just made, read from reach-picks. The store is mocked.

vi.mock("@/lib/store", () => ({
  tally: () => Promise.resolve({ total: 9, choices: { "more readers": 4, "more builders": 2, "more visitors": 1, "more trust": 2 } }),
}));

import Thanks from "../app/reach/pick/thanks/page";

describe("PM-8-45: thanks for picking", () => {
  it("states the count for the pick that was pressed, in one plain sentence", async () => {
    const html = renderToStaticMarkup(await Thanks({ searchParams: Promise.resolve({ choice: "more readers" }) }));
    expect(html).toContain("4 visitors have chosen more readers.");
  });

  it("asks for a pick when none was made, with no count", async () => {
    const html = renderToStaticMarkup(await Thanks({ searchParams: Promise.resolve({}) }));
    expect(html).toContain("Choose a reach to see how many visitors chose it.");
    expect(html).not.toContain("visitors have chosen");
  });

  it("ignores a choice that is not one of the four", async () => {
    const html = renderToStaticMarkup(await Thanks({ searchParams: Promise.resolve({ choice: "anything" }) }));
    expect(html).not.toContain("visitors have chosen");
  });
});
