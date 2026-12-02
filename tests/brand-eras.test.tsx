import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// Sprint 3, PM-3-7: /brand/eras lists the three Brand restatements oldest first,
// each ten words long and beginning with its era name, and asks the day-one
// question. The counts are read from the store on each render. The store is
// mocked, so nothing needs a database.

const tally = vi.fn();
vi.mock("@/lib/store", () => ({ tally: (name: string) => tally(name) }));
vi.mock("@/lib/store-client", () => ({
  send: vi.fn(() => Promise.resolve({ total: 0, choices: { yes: 0, no: 0 } })),
  read: vi.fn(() => Promise.resolve({ total: 0, choices: { yes: 0, no: 0 } })),
}));

import Eras from "../app/brand/eras/page";
import { BRAND_ERAS } from "../app/brand/eras/statements";
import declared from "../app/collections.json";

const render = async () => renderToStaticMarkup(await Eras());

describe("the Brand eras page (PM-3-7)", () => {
  beforeEach(() => {
    tally.mockReset().mockResolvedValue({ total: 9, choices: { yes: 7, no: 2 } });
  });

  it("renders the three eras in order, oldest first", async () => {
    const html = await render();
    const positions = ["Atlas Keel", "Harbor Lantern", "Ember Compass"].map((n) => html.indexOf(`${n}:`));
    expect(positions.every((p) => p > -1)).toBe(true);
    expect(positions[0]).toBeLessThan(positions[1]);
    expect(positions[1]).toBeLessThan(positions[2]);
  });

  it("gives each statement exactly ten words, beginning with its era name", () => {
    for (const era of BRAND_ERAS) {
      expect(era.statement.split(/\s+/)).toHaveLength(10);
      expect(era.statement.startsWith(`${era.name}:`)).toBe(true);
    }
  });

  it("shows the stored yes and no counts on each render", async () => {
    const html = await render();
    expect(tally).toHaveBeenCalledWith("day-one-answers");
    expect(html).toContain("Yes: 7");
    expect(html).toContain("No: 2");
  });

  it("asks whether this is still the product it was on its first day, with yes and no", async () => {
    const html = await render();
    expect(html).toContain("Is this still the product it was on its first day?");
    expect(html).toContain('data-element="brand.eras.vote.yes"');
    expect(html).toContain('data-element="brand.eras.vote.no"');
    expect(html).not.toMatch(/<input|<textarea/);
  });

  it("says the counts cannot be read when the store fails", async () => {
    tally.mockReset().mockRejectedValue(new Error("DATABASE_URL is not set"));
    expect(await render()).toContain("cannot be read right now");
  });

  it("declares day-one-answers with exactly two choices, yes and no", () => {
    const c = (declared.collections as Record<string, { kind: string; choices?: string[] }>)["day-one-answers"];
    expect(c.kind).toBe("choice");
    expect(c.choices).toEqual(["yes", "no"]);
  });
});
