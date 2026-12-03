import { describe, it, expect, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// PM-8-21: /brand/order shows the three homepage elements in reading order, asks
// which was read first with three matching choices, and links to / and /brand/shadow.

vi.mock("@/lib/store", () => ({ tally: () => Promise.resolve({ total: 0, choices: {} }) }));

import Order from "../app/brand/order/page";

describe("PM-8-21: the reading order page", () => {
  it("renders the heading, the box and the foundation card in reading order", async () => {
    const html = renderToStaticMarkup(await Order());
    const at = ["Heading", "Box", "Foundation card"].map((l) => html.indexOf(l));
    expect(at.every((i) => i > -1)).toBe(true);
    expect(at[0]).toBeLessThan(at[1]);
    expect(at[1]).toBeLessThan(at[2]);
  });

  it("asks one question with three choices matching the elements", async () => {
    const html = renderToStaticMarkup(await Order());
    expect(html).toContain("Which did you read first?");
    expect(html.match(/data-action="main"/g)).toHaveLength(3);
    expect(html).toContain("The heading");
    expect(html).toContain("The box");
    expect(html).toContain("The foundation card");
  });

  it("links back to / and forward to /brand/shadow", async () => {
    const html = renderToStaticMarkup(await Order());
    expect(html).toContain('href="/"');
    expect(html).toContain('href="/brand/shadow"');
  });
});
