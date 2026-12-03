import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// Sprint 7, PM-7-2: /begin asks one question with three fixed choices, each
// press is the main action, and the page shows the counts and a link home.
// The feature store and the motion toolbox are mocked.

const tally = vi.fn();
vi.mock("@/lib/store", () => ({ tally: (...args: unknown[]) => tally(...args) }));
vi.mock("../design/motion", () => import("./helpers/motion-stub"));

import Begin from "../app/begin/page";

describe("/begin", () => {
  beforeEach(() => {
    tally.mockReset();
    tally.mockResolvedValue({ total: 4, choices: { "look around": 2, "read the record": 1, "build something": 1 } });
  });

  it("asks one question with three fixed choices, shows their counts and links home", async () => {
    const html = renderToStaticMarkup(await Begin());
    expect(html).toContain('data-element="begin.question"');
    expect(html).toContain("What brought you here today?");
    expect((html.match(/data-action="main"/g) ?? []).length).toBe(3);
    for (const label of ["Look around", "Read the record", "Build something"]) expect(html).toContain(label);
    expect(html).toMatch(/<a[^>]*href="\/"[^>]*>Back to the homepage<\/a>/);
    expect(tally).toHaveBeenCalledWith("begin-choices");
  });
});
