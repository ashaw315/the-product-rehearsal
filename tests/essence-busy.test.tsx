import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// PM-6-24: the busy scale offers five numbered steps, shows the total presses
// read from busy-scale, and links back to /essence/ink. The store is mocked.

const tally = vi.fn();
vi.mock("@/lib/store", () => ({ tally: (...args: unknown[]) => tally(...args) }));

import BusyScale from "../app/essence/busy/page";
import declared from "../app/collections.json";

describe("the busy scale", () => {
  beforeEach(() => {
    tally.mockReset();
    tally.mockResolvedValue({ total: 8, choices: { "1": 1, "2": 2, "3": 2, "4": 2, "5": 1 } });
  });

  it("offers five choices numbered 1 to 5", async () => {
    const html = renderToStaticMarkup(await BusyScale());
    expect(html).toContain("How busy does this page feel?");
    expect(html.match(/<button/g)?.length).toBe(5);
    for (const n of ["1", "2", "3", "4", "5"]) expect(html).toContain(`>${n}</span>`);
  });

  it("shows the total presses read from busy-scale", async () => {
    const html = renderToStaticMarkup(await BusyScale());
    expect(tally).toHaveBeenCalledWith("busy-scale");
    expect(html).toContain('data-element="essence.busy.total">8</span>');
  });

  it("links back to /essence/ink and keeps busy-scale to exactly five keys", async () => {
    const html = renderToStaticMarkup(await BusyScale());
    expect(html).toMatch(/<a [^>]*href="\/essence\/ink"/);
    const c = (declared.collections as Record<string, { kind: string; choices?: string[] }>)["busy-scale"];
    expect(c).toMatchObject({ kind: "choice", choices: ["1", "2", "3", "4", "5"] });
  });
});
