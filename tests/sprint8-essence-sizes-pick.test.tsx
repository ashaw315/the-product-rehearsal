import { describe, it, expect, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// PM-8-35: /essence/sizes/pick shows the heading at three labelled sizes, accepts
// only the three size keys into essence-size, and links to the steps page once.

vi.mock("@/lib/store", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../lib/store")>()),
  tally: () => Promise.resolve({ total: 0, choices: {} }),
}));

import SmallestHeading from "../app/essence/sizes/pick/page";
import { collection, entryFor } from "../lib/store";

describe("PM-8-35: the smallest readable heading", () => {
  it("shows the heading at three sizes, each labelled with its step", async () => {
    const html = renderToStaticMarkup(await SmallestHeading());
    expect(html.match(/data-step="size \d"/g)).toHaveLength(3);
    for (const label of ["Step 1", "Step 2", "Step 3"]) expect(html).toContain(label);
    expect(html.match(/Built for what comes next\./g)).toHaveLength(3);
  });

  it("accepts only the three size keys into essence-size", () => {
    const c = collection("essence-size");
    expect(c).not.toBeNull();
    for (const key of ["size 1", "size 2", "size 3"]) expect(entryFor(c!, { choice: key })).toEqual({ choice: key });
    expect(entryFor(c!, { choice: "size 4" })).toBeNull();
  });

  it("links to /essence/sizes/steps once", async () => {
    const html = renderToStaticMarkup(await SmallestHeading());
    expect(html.match(/href="\/essence\/sizes\/steps"/g)).toHaveLength(1);
  });
});
