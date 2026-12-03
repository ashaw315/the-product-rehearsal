import { describe, it, expect, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import declared from "../app/collections.json";

// Sprint 7, PM-7-29: /essence/where/pick offers four choices, and the store takes
// only those four keys for essence-pick, each count capped at 9999. The motion
// toolbox is mocked; the store's own checks are real.

vi.mock("../design/motion", () => import("./helpers/motion-stub"));

import EssenceWherePick from "../app/essence/where/pick/page";
import { collection, entryFor } from "../lib/store";

describe("/essence/where/pick", () => {
  it("renders the four choices and the Choose action", () => {
    const html = renderToStaticMarkup(<EssenceWherePick />);
    for (const label of ["Read the record", "Try the flow", "See what changed", "Look at the roadmap"]) {
      expect(html).toContain(label);
    }
    expect(html.match(/aria-pressed=/g)).toHaveLength(4);
    expect(html).toMatch(/data-action="main"[^>]*>Choose</);
  });

  it("accepts only the four named keys for essence-pick", () => {
    const c = collection("essence-pick");
    expect(c).not.toBeNull();
    for (const key of ["read the record", "try the flow", "see what changed", "look at the roadmap"]) {
      expect(entryFor(c!, { choice: key })).toEqual({ choice: key });
    }
    expect(entryFor(c!, { choice: "something else" })).toBeNull();
    expect(entryFor(c!, {})).toBeNull();
  });

  it("caps the essence-pick collection at 9999", () => {
    const c = (declared.collections as Record<string, { cap?: number }>)["essence-pick"];
    expect(c.cap).toBe(9999);
  });
});
