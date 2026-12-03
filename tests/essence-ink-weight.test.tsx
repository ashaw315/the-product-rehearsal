import { describe, it, expect, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// Sprint 7, PM-7-18: /essence/ink gains an Ink weight section whose bars follow
// the ink of each homepage element, heaviest first, and the page keeps its
// ledger. The metric function and motion are mocked.

vi.mock("@/lib/product-metrics", () => ({ getAllMetrics: async () => ({ sprintCount: 7 }) }));
vi.mock("../design/motion", () => import("./helpers/motion-stub"));

import EssenceInk from "../app/essence/ink/page";

describe("the Ink weight section on /essence/ink", () => {
  it("opens beneath the ledger, after the existing content", async () => {
    const html = renderToStaticMarkup(await EssenceInk());
    expect(html).toContain("Ink weight");
    expect(html.indexOf('data-element="essence.ink.ledger"')).toBeLessThan(html.indexOf('data-element="essence.ink.weight"'));
    expect(html).toMatch(/data-action="main"[^>]*>Read ink weight</);
  });

  it("orders the bars from heaviest to lightest, the heaviest at full width", async () => {
    const html = renderToStaticMarkup(await EssenceInk());
    const rows = [...html.matchAll(/data-element="essence\.ink\.weight\.rows\.bar" data-width="(\d+)"/g)].map((m) => Number(m[1]));
    expect(rows).toHaveLength(6);
    expect(rows[0]).toBe(100);
    expect([...rows].sort((a, b) => b - a)).toEqual(rows);
    const weights = html.slice(html.indexOf('data-element="essence.ink.weight.rows"'));
    expect(weights.indexOf("The foundation scaffold")).toBeLessThan(weights.indexOf("Where the brand has been"));
  });
});
