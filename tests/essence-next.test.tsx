import { describe, it, expect, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// Sprint 7, PM-7-30: /essence/next shows exactly one link, to the route that
// matches the most recent choice, and to /essence/where when there is none.

vi.mock("../design/motion", () => import("./helpers/motion-stub"));

import EssenceNext from "../app/essence/next/page";
import { NEXT_STEPS, nextStep } from "../app/essence/next/nextStep";

async function linksFor(choice?: string) {
  const html = renderToStaticMarkup(await EssenceNext({ searchParams: Promise.resolve({ choice }) }));
  return { html, links: html.match(/<a\b[^>]*href="[^"]*"/g) ?? [] };
}

describe("/essence/next", () => {
  it("maps each of the four choices to its existing route", () => {
    expect(nextStep("read the record").href).toBe("/research");
    expect(nextStep("try the flow").href).toBe("/begin");
    expect(nextStep("see what changed").href).toBe("/changelog");
    expect(nextStep("look at the roadmap").href).toBe("/roadmap");
    expect(Object.keys(NEXT_STEPS)).toHaveLength(4);
  });

  it("shows exactly one link, to the route for the choice made", async () => {
    const { links, html } = await linksFor("try the flow");
    expect(links).toHaveLength(1);
    expect(links[0]).toContain('href="/begin"');
    expect(html).toContain("Try the flow");
  });

  it("falls back to one link to /essence/where with no recorded choice", async () => {
    const { links } = await linksFor(undefined);
    expect(links).toHaveLength(1);
    expect(links[0]).toContain('href="/essence/where"');
    const unknown = await linksFor("not a choice");
    expect(unknown.links).toHaveLength(1);
    expect(unknown.links[0]).toContain('href="/essence/where"');
  });
});
