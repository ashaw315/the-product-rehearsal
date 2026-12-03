import { describe, it, expect } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// PM-6-17: the first look page offers exactly four sections. first-look is
// declared with those four choices.

import FirstLook from "../app/reach/first/page";
import declared from "../app/collections.json";
import { FIRST_LOOK_CHOICES } from "../app/reach/first-look";

describe("the first look page", () => {
  it("renders exactly four choices, the four sections", () => {
    const html = renderToStaticMarkup(<FirstLook />);
    expect(html.match(/type="radio"/g)?.length).toBe(4);
    for (const label of ["Homepage brand card", "Reach section", "Begin flow", "Roadmap"]) expect(html).toContain(label);
    expect(html).toContain("Choose first look");
  });

  it("is a fixed list of four, capped at four entries", () => {
    expect(FIRST_LOOK_CHOICES).toHaveLength(4);
    const c = (declared.collections as Record<string, { kind: string; choices?: string[]; cap?: number }>)["first-look"];
    expect(c).toMatchObject({ kind: "choice", cap: 4, choices: FIRST_LOOK_CHOICES.map((x) => x.value) });
  });
});
