import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// Sprint 8 rebalance, /begin: "Look around" is the accent button, and "Read the
// record" and "Build something" are the ground colour with an ink border and
// ink text. All three stay in one left-aligned column. The feature store is
// mocked, so nothing touches a database.

const tally = vi.fn();
vi.mock("@/lib/store", () => ({ tally: (...args: unknown[]) => tally(...args) }));

import Begin from "../app/begin/page";

function buttonFor(html: string, label: string): string {
  const at = html.indexOf(`>${label}</button>`);
  const open = html.lastIndexOf("<button", at);
  return html.slice(open, at);
}

describe("Sprint 8 rebalance: the begin buttons", () => {
  beforeEach(() => {
    tally.mockReset().mockResolvedValue({ total: 0, choices: { "look around": 0, "read the record": 0, "build something": 0 } });
  });

  it("leads with Look around in the accent colour", async () => {
    const html = renderToStaticMarkup(await Begin());
    const button = buttonFor(html, "Look around");
    expect(button).toContain("background:var(--era-accent)");
    expect(button).toContain("color:var(--era-ground)");
  });

  it("draws Read the record and Build something in the ground colour with an ink border and ink text", async () => {
    const html = renderToStaticMarkup(await Begin());
    for (const label of ["Read the record", "Build something"]) {
      const button = buttonFor(html, label);
      expect(button).toContain("background:var(--era-ground)");
      expect(button).toContain("color:var(--era-ink)");
      expect(button).toContain("border:1px solid var(--era-ink)");
    }
  });

  it("keeps all three choices in one column, left-aligned, and still records a press", async () => {
    const html = renderToStaticMarkup(await Begin());
    expect(html).toContain("flex-direction:column");
    expect(html).toContain("align-items:flex-start");
    expect(html.match(/data-action="main"/g)?.length).toBe(3);
  });
});
