import { describe, it, expect } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import Begin from "../app/begin/page";
import { BEGIN_CHOICES } from "../app/begin/choices";
import { collection } from "../lib/store";

// PM-4-2: the /begin page asks one question with three fixed choices, and the
// press is counted in the begin-choices collection. The store itself is not
// touched here: the choices are checked as declared.

describe("PM-4-2: the /begin page", () => {
  it("renders one question and exactly three fixed choices", () => {
    const html = renderToStaticMarkup(Begin());
    expect(html).toContain("What brought you here today?");
    expect(html.match(/<button/g)).toHaveLength(3);
    for (const choice of ["look around", "read the record", "build something"]) {
      expect(html).toContain(`>${choice}</button>`);
    }
  });

  it("marks the choices as the page's main action", () => {
    const html = renderToStaticMarkup(Begin());
    expect(html.match(/data-action="main"/g)).toHaveLength(3);
  });

  it("links back to the homepage", () => {
    const html = renderToStaticMarkup(Begin());
    expect(html).toMatch(/<a[^>]*href="\/"[^>]*>Back to the homepage<\/a>/);
  });

  it("declares begin-choices as a choice collection of the three fixed choices", () => {
    const c = collection("begin-choices");
    expect(c?.kind).toBe("choice");
    expect(c?.choices).toEqual([...BEGIN_CHOICES]);
    expect(c?.choices).toHaveLength(3);
  });
});
