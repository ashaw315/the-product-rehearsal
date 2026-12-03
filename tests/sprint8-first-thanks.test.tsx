import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// PM-8-27: /reach/thanks states the running count of first-look choices, read
// from the store, and has one return action to /. The store is mocked.

const tally = vi.fn();
vi.mock("@/lib/store", () => ({ tally: (...args: unknown[]) => tally(...args) }));

import Thanks from "../app/reach/thanks/page";

describe("PM-8-27: the first look thanks page", () => {
  beforeEach(() => {
    tally.mockReset().mockResolvedValue({ total: 17, choices: {} });
  });

  it("states the running count read from first-look", async () => {
    const html = renderToStaticMarkup(await Thanks());
    expect(tally).toHaveBeenCalledWith("first-look");
    expect(html).toContain("First-look choices so far: 17");
  });

  it("has one return action to the homepage", async () => {
    const html = renderToStaticMarkup(await Thanks());
    expect(html).toContain("Return to the homepage");
    expect(html.match(/href="\/"/g)).toHaveLength(1);
    expect(html.match(/data-action="main"/g)).toHaveLength(1);
  });
});
