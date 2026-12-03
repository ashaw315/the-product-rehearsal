import { describe, it, expect } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// PM-6-25: the quiet reading page shows the plain reading in one column, with
// no block or shadow, and offers Keep reading or Go back.

import QuietReading from "../app/reach/quiet/page";
import declared from "../app/collections.json";

describe("the quiet reading page", () => {
  it("shows the plain reading in one column with no block and no shadow", () => {
    const html = renderToStaticMarkup(<QuietReading />);
    const start = html.indexOf('data-element="reach.quiet.text"');
    const text = html.slice(start, html.indexOf('data-element="reach.quiet.choice"'));
    expect(text).toContain("Press the button to begin, and answer one question.");
    expect(text).toContain("Nothing you type is stored; only counts are kept.");
    expect(text).not.toMatch(/box-shadow|background|border-radius|<button/);
    expect(text.match(/<p /g)?.length).toBe(3);
  });

  it("offers Keep reading and Go back", () => {
    const html = renderToStaticMarkup(<QuietReading />);
    expect(html).toContain(">Keep reading</span>");
    expect(html).toContain(">Go back</span>");
  });

  it("keeps quiet-choice to two keys", () => {
    const c = (declared.collections as Record<string, { kind: string; choices?: string[] }>)["quiet-choice"];
    expect(c).toMatchObject({ kind: "choice", choices: ["keep reading", "go back"] });
  });
});
