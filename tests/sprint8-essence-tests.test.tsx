import { describe, it, expect, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// PM-8-43: /essence/tests shows getTestsPassing() as the largest text on the page,
// beside a sentence that says what it counts. The metric is mocked.

vi.mock("@/lib/product-metrics", () => ({ getTestsPassing: () => Promise.resolve(100) }));

import Tests from "../app/essence/tests/page";

describe("PM-8-43: tests passing in plain view", () => {
  it("shows the number as the largest text, with a plain sentence beside it", async () => {
    const html = renderToStaticMarkup(await Tests());
    expect(html).toContain(">100<");
    expect(html).toMatch(/font-size:5rem/);
    expect(html).toContain("This is the share of the product&#x27;s tests that pass, as a percentage.");
  });
});
