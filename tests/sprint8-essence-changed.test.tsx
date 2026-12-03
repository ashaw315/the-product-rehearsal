import { describe, it, expect, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// PM-8-32: /essence/changed shows the sprint number in its heading, lists at most
// five lines of at most twelve words each, and links back to /changelog once.

vi.mock("@/lib/product-metrics", () => ({ getSprintCount: () => Promise.resolve(8) }));

import Changed from "../app/essence/changed/page";
import { CHANGED_LINES } from "../app/components/changed-lines";

describe("PM-8-32: what changed in plain words", () => {
  it("shows the sprint number in its heading", async () => {
    const html = renderToStaticMarkup(await Changed());
    expect(html).toContain("Sprint 8: what changed");
  });

  it("lists no more than five lines, each of no more than twelve words", () => {
    expect(CHANGED_LINES.length).toBeLessThanOrEqual(5);
    for (const line of CHANGED_LINES) expect(line.trim().split(/\s+/).length).toBeLessThanOrEqual(12);
  });

  it("links back to /changelog once", async () => {
    const html = renderToStaticMarkup(await Changed());
    expect(html.match(/href="\/changelog"/g)).toHaveLength(1);
  });
});
