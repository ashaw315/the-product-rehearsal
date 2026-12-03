import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// PM-6-28: the thanks page after a first look choice shows the running count
// from first-look and one action back to the homepage. The store is mocked.

const tally = vi.fn();
vi.mock("@/lib/store", () => ({ tally: (...args: unknown[]) => tally(...args) }));

import FirstLookThanks from "../app/reach/thanks/page";
import FirstLook from "../app/reach/first/page";

describe("the first look thanks page", () => {
  beforeEach(() => {
    tally.mockReset();
  });

  it("states the running count of first-look choices", async () => {
    tally.mockResolvedValue({ total: 9 });
    const html = renderToStaticMarkup(await FirstLookThanks());
    expect(tally).toHaveBeenCalledWith("first-look");
    expect(html).toContain("First looks so far:");
    expect(html).toContain(">9</output>");
  });

  it("has one main action, Return to the homepage, linking to /", async () => {
    tally.mockResolvedValue({ total: 0 });
    const html = renderToStaticMarkup(await FirstLookThanks());
    const link = html.match(/<a [^>]*>Return to the homepage<\/a>/)?.[0] ?? "";
    expect(link).toContain('href="/"');
    expect(link).toContain('data-action="main"');
    expect(html.match(/data-action="main"/g)?.length).toBe(1);
  });

  it("is where a first look choice sends the visitor", () => {
    expect(renderToStaticMarkup(<FirstLook />)).toContain('data-element="reach.first"');
  });
});
