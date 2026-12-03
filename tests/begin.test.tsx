import { describe, it, expect } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import Begin from "../app/begin/page";
import { BeginResult, BEGIN_CHOICES } from "../app/components/BeginChoices";

// Sprint 5, PM-5-2: the /begin page asks one question with three fixed choices.
// The send() calls go to the browser's fetch, so the tests only render markup.

describe("the begin flow (PM-5-2)", () => {
  it("renders one question and exactly three fixed choices", () => {
    const html = renderToStaticMarkup(<Begin />);
    expect(html).toContain("What brought you here today?");
    expect(html.match(/data-action="main"/g)).toHaveLength(3);
    expect(BEGIN_CHOICES.map((c) => c.value)).toEqual(["look around", "read the record", "build something"]);
    for (const c of BEGIN_CHOICES) expect(html).toContain(`>${c.label}</button>`);
  });

  it("links back to the homepage", () => {
    const html = renderToStaticMarkup(<Begin />);
    expect(html).toContain('href="/"');
  });

  it("shows the three counts and a link back after a press", () => {
    const html = renderToStaticMarkup(<BeginResult counts={{ "look around": 4, "read the record": 2 }} />);
    expect(html).toContain("Look around: 4");
    expect(html).toContain("Read the record: 2");
    expect(html).toContain("Build something: 0");
    expect(html).toContain('href="/"');
  });
});
