import { describe, it, expect } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import declared from "../app/collections.json";
import Begin from "../app/begin/page";

// Sprint 2, PM-2-2: the /begin page asks one question with three fixed choices,
// each press is counted in the begin-choices collection, and the page links
// back to the homepage. The page is rendered to static markup; nothing here
// touches the database.

describe("the begin flow (PM-2-2)", () => {
  it("asks one question", () => {
    const html = renderToStaticMarkup(<Begin />);
    expect(html).toContain('data-element="begin.question"');
    expect(html).toContain("What brought you here today?");
    expect(html.match(/\?/g)).toHaveLength(1);
  });

  it("offers exactly the three fixed choices, as the one main action", () => {
    const html = renderToStaticMarkup(<Begin />);
    const buttons = html.match(/<button\b[^>]*>[^<]+<\/button>/g) ?? [];
    expect(buttons).toHaveLength(3);
    expect(html).toContain(">Look around<");
    expect(html).toContain(">Read the record<");
    expect(html).toContain(">Build something<");
    for (const b of buttons) expect(b).toContain('data-action="main"');
  });

  it("links back to the homepage", () => {
    const html = renderToStaticMarkup(<Begin />);
    expect(html).toMatch(/<a\b[^>]*href="\/"[^>]*>Back to the homepage<\/a>/);
  });

  it("counts into a collection that holds only the three choices and counts", () => {
    const collection = (declared.collections as Record<string, { kind: string; choices?: string[] }>)["begin-choices"];
    expect(collection.kind).toBe("choice");
    expect(collection.choices).toHaveLength(3);
    expect(collection.choices).toEqual(["look around", "read the record", "build something"]);
  });
});
