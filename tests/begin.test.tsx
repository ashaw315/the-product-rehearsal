import { describe, it, expect } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import Begin from "../app/begin/page";
import declared from "../app/collections.json";

// PM-6-2: the /begin page asks one question with three fixed choices, and its
// presses are counted in begin-choices, which holds only counts.

describe("the begin page", () => {
  it("asks one question with three fixed choices and a link back to the homepage", () => {
    const html = renderToStaticMarkup(<Begin />);
    expect(html).toContain("What brought you here today?");
    expect(html.match(/<button/g)?.length).toBe(3);
    for (const label of ["Look around", "Read the record", "Build something"]) expect(html).toContain(label);
    expect(html).toContain('data-action="main"');
    expect(html).toMatch(/<a [^>]*data-element="begin\.back"[^>]*href="\/"/);
  });

  it("counts presses in begin-choices, which holds three choices and no free text", () => {
    const c = (declared.collections as Record<string, { kind: string; choices?: string[] }>)["begin-choices"];
    expect(c.kind).toBe("choice");
    expect(c.choices).toEqual(["look around", "read the record", "build something"]);
  });
});
