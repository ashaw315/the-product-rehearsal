import { describe, it, expect } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// PM-8-30: each of the four choices maps to one existing route, the page shows
// exactly one link, and with no choice it links to /essence/where.

import NextStep from "../app/essence/next/page";
import { nextStep } from "../app/components/next-step";

const render = async (choice?: string) =>
  renderToStaticMarkup(await NextStep({ searchParams: Promise.resolve(choice === undefined ? {} : { choice }) }));

describe("PM-8-30: one plain next step", () => {
  it("maps each choice to its route", () => {
    expect(nextStep("read the record").href).toBe("/research");
    expect(nextStep("try the flow").href).toBe("/begin");
    expect(nextStep("see what changed").href).toBe("/changelog");
    expect(nextStep("look at the roadmap").href).toBe("/roadmap");
  });

  it("shows exactly one link, to the route for the recorded choice", async () => {
    const html = await render("see what changed");
    expect(html.match(/<a /g)).toHaveLength(1);
    expect(html).toContain('href="/changelog"');
  });

  it("falls back to one link to /essence/where with no recorded choice", async () => {
    const html = await render();
    expect(html.match(/<a /g)).toHaveLength(1);
    expect(html).toContain('href="/essence/where"');
    expect(nextStep("something else").href).toBe("/essence/where");
  });
});
