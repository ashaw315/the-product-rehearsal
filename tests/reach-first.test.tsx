import { describe, it, expect } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import declared from "../app/collections.json";
import ReachFirst from "../app/reach/first/page";
import ReachChoose from "../app/reach/choose/page";

// Sprint 5, PM-5-18: /reach/first offers four fixed sections, the visitor chooses
// one, and the press is the main action. The page reads no store.

describe("the first look page (PM-5-18)", () => {
  it("renders exactly four choices, the four sections", () => {
    const html = renderToStaticMarkup(<ReachFirst />);
    for (const label of ["Homepage brand card", "Reach section", "Begin flow", "Roadmap"]) {
      expect(html).toContain(`>${label}</span>`);
    }
    expect(html.match(/aria-pressed="false"/g)).toHaveLength(4);
  });

  it("has one main action, Choose first look", () => {
    const html = renderToStaticMarkup(<ReachFirst />);
    expect(html.match(/data-action="main"/g)).toHaveLength(1);
    expect(html).toContain(">Choose first look</button>");
  });

  it("the Choose first look button is pressable on first load, before any choice is picked", () => {
    const html = renderToStaticMarkup(<ReachFirst />);
    const button = html.match(/<button[^>]*data-action="main"[^>]*>/)?.[0] ?? "";
    expect(button).not.toContain("disabled");
  });

  it("declares the first-look collection with the same four sections", () => {
    const choices = (declared as { collections: Record<string, { choices?: string[] }> }).collections["first-look"]
      .choices;
    expect(choices).toEqual(["homepage brand card", "reach section", "begin flow", "roadmap"]);
  });

  it("is linked from the one-choice page", () => {
    const html = renderToStaticMarkup(<ReachChoose />);
    expect(html).toContain('href="/reach/first"');
  });
});
