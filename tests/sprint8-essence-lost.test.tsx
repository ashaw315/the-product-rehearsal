import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// PM-8-34: /essence/lost shows one button, I am lost, the total of presses and a
// link back to /essence/where. essence-lost is capped at 9999. The store is mocked.

const tally = vi.fn();
vi.mock("@/lib/store", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../lib/store")>()),
  tally: (...args: unknown[]) => tally(...args),
}));

import Lost from "../app/essence/lost/page";
import declared from "../app/collections.json";

describe("PM-8-34: the I am lost button", () => {
  beforeEach(() => {
    tally.mockReset().mockResolvedValue({ total: 12 });
  });

  it("shows one button labelled I am lost and the current total", async () => {
    const html = renderToStaticMarkup(await Lost());
    expect(tally).toHaveBeenCalledWith("essence-lost");
    expect(html.match(/data-action="main"/g)).toHaveLength(1);
    expect(html).toContain("I am lost");
    expect(html).toContain(">12<");
  });

  it("links back to /essence/where", async () => {
    const html = renderToStaticMarkup(await Lost());
    expect(html).toContain('href="/essence/where"');
  });

  it("caps essence-lost at 9999", () => {
    const c = (declared.collections as Record<string, { kind: string; cap?: number }>)["essence-lost"];
    expect(c.kind).toBe("count");
    expect(c.cap).toBe(9999);
  });
});
