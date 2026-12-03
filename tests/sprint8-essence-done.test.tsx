import { describe, it, expect } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// PM-8-31: /essence/done states in one sentence that the visitor has found a next
// step, and holds exactly one link, to the homepage.

import Done from "../app/essence/done/page";

describe("PM-8-31: done and back home", () => {
  it("states that the visitor has found a next step, in one sentence", () => {
    const html = renderToStaticMarkup(<Done />);
    expect(html).toContain("You have found a next step.");
  });

  it("holds exactly one link, to /", () => {
    const html = renderToStaticMarkup(<Done />);
    expect(html.match(/<a /g)).toHaveLength(1);
    expect(html).toContain('href="/"');
  });
});
