import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import declared from "../app/collections.json";

// Sprint 5, PM-5-17: /brand/weight sizes each era by the sprints it holds, the
// largest first, with the day-one vote as the first entry. The sprint count, the
// day-one counts and the store are mocked.

const sprints = vi.fn<() => Promise<number>>();
vi.mock("@/lib/product-metrics", () => ({ getSprintCount: () => sprints() }));
const tally = vi.fn<(name: string) => Promise<{ total: number; choices?: Record<string, number> }>>();
vi.mock("@/lib/store", () => ({ tally: (name: string) => tally(name) }));

import BrandWeight from "../app/brand/weight/page";
import BrandEras from "../app/brand/eras/page";
import { ERAS, eraForSprint } from "../design";

describe("the brand weight page (PM-5-17)", () => {
  beforeEach(() => {
    sprints.mockReset();
    sprints.mockResolvedValue(9);
    tally.mockReset();
    tally.mockResolvedValue({ total: 5, choices: { yes: 3, no: 2 } });
  });

  it("sizes each era by the sprints it holds, largest first, with the largest at full width", async () => {
    const html = renderToStaticMarkup(await BrandWeight());
    const held = new Map<string, number>();
    for (let s = 1; s <= 9; s++) held.set(eraForSprint(s).name, (held.get(eraForSprint(s).name) ?? 0) + 1);
    const ordered = [...held.entries()].sort((a, b) => b[1] - a[1]);
    const largest = ordered[0][1];

    const positions = ordered.map(([name]) => html.indexOf(`>${name}</p>`));
    expect(positions.every((i) => i >= 0)).toBe(true);
    for (let i = 1; i < positions.length; i++) expect(positions[i - 1]).toBeLessThan(positions[i]);

    const card = (name: string) => html.slice(html.indexOf(`>${name}</p>`), html.indexOf("</div>", html.indexOf(`>${name}</p>`)));
    expect(html).toContain(`width:100%`);
    for (const [name, n] of ordered) {
      const pct = Math.round((n / largest) * 1000) / 10;
      expect(card(name)).toBeDefined();
      expect(html).toContain(`width:${pct}%`);
    }
  });

  it("shows the day-one vote as the first entry, before the era cards", async () => {
    const html = renderToStaticMarkup(await BrandWeight());
    const vote = html.indexOf("Day-one vote: yes 3, no 2");
    const firstCard = html.indexOf('data-element="brand.weight.cards"');
    expect(vote).toBeGreaterThan(-1);
    expect(vote).toBeLessThan(firstCard);
  });

  it("has one main action, Size this era, and declares every era as a choice", async () => {
    const html = renderToStaticMarkup(await BrandWeight());
    expect(html.match(/data-action="main"/g)).toHaveLength(1);
    expect(html).toContain(">Size this era</button>");
    const choices = (declared as { collections: Record<string, { choices?: string[] }> }).collections["era-sizes"]
      .choices;
    for (const era of ERAS) expect(choices).toContain(era.name);
  });

  it("is linked from the brand eras page", async () => {
    const html = renderToStaticMarkup(await BrandEras());
    expect(html).toContain('href="/brand/weight"');
  });
});
