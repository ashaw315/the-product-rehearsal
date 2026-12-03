import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// Sprint 7, PM-7-14: /brand/colors/check offers the four stripes as one choice,
// counted per stripe in stripe-check, and is linked from the color key. The
// feature store and motion are mocked.

const tally = vi.fn();
vi.mock("@/lib/store", () => ({ tally: (...args: unknown[]) => tally(...args) }));
vi.mock("../design/motion", () => import("./helpers/motion-stub"));

import StripeCheck from "../app/brand/colors/check/page";

describe("/brand/colors/check", () => {
  beforeEach(() => {
    tally.mockReset();
    tally.mockResolvedValue({ total: 0, choices: {} });
  });

  it("renders all four stripes as the one fixed choice", async () => {
    const html = renderToStaticMarkup(await StripeCheck());
    for (const label of ["Striped bar", "Solid patch", "Hatched band", "Hairline rule"]) expect(html).toContain(label);
    expect(html.match(/data-element="brand\.colors\.check\.choice"/g)).toHaveLength(1);
    expect((html.match(/data-action="main"/g) ?? []).length).toBe(4);
    expect(tally).toHaveBeenCalledWith("stripe-check");
  });
});
