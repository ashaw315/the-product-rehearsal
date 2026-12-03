import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import declared from "../app/collections.json";

// Sprint 7, PM-7-5: /reach has one main button, Give reach, and shows the count.
// Each press adds one entry to reach-presses, a capped count collection. The
// database and motion are mocked; nothing reaches a real store.

const tally = vi.fn();
const sql = vi.fn();
vi.mock("@/lib/store", async (importOriginal) => {
  const actual = await importOriginal<typeof import("../lib/store")>();
  return { ...actual, tally: (...args: unknown[]) => tally(...args) };
});
vi.mock("@/lib/db", () => ({ sql: (...args: unknown[]) => sql(...args) }));
vi.mock("../design/motion", () => import("./helpers/motion-stub"));

import Reach from "../app/reach/page";
import { record } from "../lib/store";

describe("/reach", () => {
  beforeEach(() => {
    tally.mockReset();
    sql.mockReset();
    tally.mockResolvedValue({ total: 42 });
    sql.mockResolvedValue([]);
  });

  it("has one button labelled Give reach, no other form controls, and the count", async () => {
    const html = renderToStaticMarkup(await Reach());
    expect(html.match(/<button/g)?.length).toBe(1);
    expect(html).toContain(">Give reach</button>");
    expect(html).not.toMatch(/<(input|select|textarea|form)\b/);
    expect(html).toContain('data-element="reach.give.count"');
    expect(html).toContain(">42<");
    expect(html).toContain("This count is the total reach given so far");
    expect(tally).toHaveBeenCalledWith("reach-presses");
  });

  it("declares reach-presses as a capped count collection", () => {
    const c = (declared.collections as Record<string, { kind: string; cap?: number }>)["reach-presses"];
    expect(c.kind).toBe("count");
    expect(c.cap).toBeLessThanOrEqual(20000);
  });

  it("adds exactly one entry for each press", async () => {
    await record("reach-presses", {});
    const inserts = sql.mock.calls.filter((call) => call[0].join("").includes("insert into store.entries"));
    expect(inserts).toHaveLength(1);
  });
});
