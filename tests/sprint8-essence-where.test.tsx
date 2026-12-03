import { describe, it, expect, vi } from "vitest";
import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";

// PM-8-28: /essence/where shows the sprint and feature counts as two labelled
// numbers and one link to pick; the homepage holds exactly one link to it. The
// metrics are mocked, and the motion toolbox is replaced by plain wrappers.

vi.mock("@/lib/product-metrics", () => ({
  getSprintCount: () => Promise.resolve(8),
  getFeatureCount: () => Promise.resolve(42),
  getNorthStar: () => Promise.resolve(0),
  getEngagement: () => Promise.resolve(0),
  getVelocity: () => Promise.resolve(0),
}));

vi.mock("../design/motion", () => {
  function Pass({ children }: { children?: ReactNode }) {
    return <div>{children}</div>;
  }
  function Scene({ children, className }: { children?: ReactNode; className?: string }) {
    return <section className={className}>{children}</section>;
  }
  return { MotionRoot: Pass, useMotion: () => ({}), Scene, Pin: Pass, Layer: Pass, Reveal: Pass, SplitText: Pass, ScrollColor: Pass };
});

import Where from "../app/essence/where/page";
import Home from "../app/page";

describe("PM-8-28: where you are", () => {
  it("shows the sprint and feature counts as two labelled numbers and one link", async () => {
    const html = renderToStaticMarkup(await Where());
    expect(html).toContain("Sprints completed");
    expect(html).toContain(">8<");
    expect(html).toContain("Features shipped");
    expect(html).toContain(">42<");
    expect(html.match(/href="\/essence\/where\/pick"/g)).toHaveLength(1);
  });

  it("is linked exactly once from the homepage", async () => {
    const html = renderToStaticMarkup(await Home());
    expect(html.match(/href="\/essence\/where"/g)).toHaveLength(1);
  });
});
