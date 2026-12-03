import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// PM-8-2: /begin asks one question with three fixed choices, and links back to
// the homepage. The feature store is mocked, so nothing touches a database.

const tally = vi.fn();
vi.mock("@/lib/store", () => ({ tally: (...args: unknown[]) => tally(...args) }));

import Begin from "../app/begin/page";

describe("PM-8-2: the begin flow asks one question", () => {
  beforeEach(() => {
    tally.mockReset().mockResolvedValue({ total: 0, choices: { "look around": 0, "read the record": 0, "build something": 0 } });
  });

  it("renders one question, three choices as main actions, and the back link", async () => {
    const html = renderToStaticMarkup(await Begin());
    expect(html).toContain("What brought you here today?");
    expect(html.match(/data-action="main"/g)).toHaveLength(3);
    for (const label of ["Look around", "Read the record", "Build something"]) expect(html).toContain(label);
    expect(html).toContain('href="/"');
    expect(tally).toHaveBeenCalledWith("begin-choices");
  });
});
