import { describe, it, expect, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// PM-8-41: /essence/sprints shows the sprint count and the velocity, and lists
// the sprints oldest first. The metrics are mocked.

vi.mock("@/lib/product-metrics", () => ({
  getSprintCount: () => Promise.resolve(5),
  getVelocity: () => Promise.resolve(3.5),
}));

import Sprints from "../app/essence/sprints/page";

describe("PM-8-41: sprints shipped", () => {
  it("shows the sprint count and the velocity", async () => {
    const html = renderToStaticMarkup(await Sprints());
    expect(html).toContain('data-element="essence.sprints.count"');
    expect(html).toContain(">5<");
    expect(html).toContain('data-element="essence.sprints.velocity"');
    expect(html).toContain(">3.5<");
  });

  it("lists the sprints in release order, oldest first", async () => {
    const html = renderToStaticMarkup(await Sprints());
    const numbers = [...html.matchAll(/data-sprint="(\d+)"/g)].map((m) => Number(m[1]));
    expect(numbers).toEqual([1, 2, 3, 4, 5]);
  });
});
