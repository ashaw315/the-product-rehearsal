import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import declared from "../app/collections.json";

// Sprint 7, PM-7-24, PM-7-25 and PM-7-26: the quiet reading page, the eras kept
// on the brand eras page, and the size steps check. The feature store and motion
// are mocked.

const tally = vi.fn();
vi.mock("@/lib/store", () => ({ tally: (...args: unknown[]) => tally(...args) }));
vi.mock("../design/motion", () => import("./helpers/motion-stub"));

import ReachQuiet from "../app/reach/quiet/page";
import BrandEras from "../app/brand/eras/page";
import EssenceSizeSteps from "../app/essence/sizes/steps/page";

const declaredChoices = (name: string) => (declared.collections as Record<string, { kind: string; choices: string[] }>)[name];

describe("/reach/quiet", () => {
  beforeEach(() => {
    tally.mockReset();
    tally.mockResolvedValue({ total: 0, choices: {} });
  });

  it("shows the plain reading in one column, with no block or shadow", async () => {
    const html = renderToStaticMarkup(await ReachQuiet());
    expect(html).toContain("The box opens one question: what brought you here today.");
    const reading = html.slice(html.indexOf('data-element="reach.quiet.reading"'), html.indexOf('data-element="reach.quiet.choice"'));
    expect(reading).not.toMatch(/background|box-shadow|border/);
  });

  it("offers Keep reading or Go back, each counted", async () => {
    const html = renderToStaticMarkup(await ReachQuiet());
    expect(html).toMatch(/data-action="main"[^>]*>Keep reading</);
    expect(html).toMatch(/data-action="main"[^>]*>Go back</);
    expect(declaredChoices("quiet-choice").choices).toEqual(["keep reading", "go back"]);
  });
});

describe("/brand/eras eras kept", () => {
  beforeEach(() => {
    tally.mockReset();
    tally.mockResolvedValue({ total: 0, choices: {} });
  });

  it("lists the six eras in order, oldest first, each with an answer slot", async () => {
    const html = renderToStaticMarkup(await BrandEras());
    const names = ["Atlas Keel", "Harbor Lantern", "Ember Compass", "Cedar Meridian", "Juniper Beacon", "Slate Varden"];
    const start = html.indexOf('data-element="brand.eras.kept"');
    const section = html.slice(start, html.indexOf("</section>", start));
    expect(section).toContain("Eras kept on the page");
    const at = names.map((n) => section.indexOf(`>${n}</span>`));
    expect(at.every((i) => i > -1)).toBe(true);
    expect([...at].sort((a, b) => a - b)).toEqual(at);
    expect(section.match(/data-element="brand\.eras\.kept\.row"/g)).toHaveLength(6);
  });
});

describe("/essence/sizes/steps", () => {
  beforeEach(() => {
    tally.mockReset();
    tally.mockResolvedValue({ total: 0, choices: {} });
  });

  it("lists the three size steps in order and states the rule", async () => {
    const html = renderToStaticMarkup(await EssenceSizeSteps());
    expect(html.match(/data-element="essence\.sizes\.steps\.row"/g)).toHaveLength(3);
    const at = ["Heading", "Box", "Foundation card"].map((l) => html.indexOf(`>${l}</span>`));
    expect([...at].sort((a, b) => a - b)).toEqual(at);
    expect(html).toContain("the foundation card is no larger than the heading");
    expect(html).toContain("Is the card the right size?");
    expect(declaredChoices("size-step-check").choices).toEqual(["yes", "no"]);
  });
});
