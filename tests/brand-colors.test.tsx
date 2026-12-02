import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// PM-4-9: /brand/colors names every palette token with its value, shows the
// stripes as a labelled key, and each swatch copies its value. The metric read
// is mocked, so the era is set by the test.

const getSprintCount = vi.fn<() => Promise<number>>();
vi.mock("@/lib/product-metrics", () => ({ getSprintCount: () => getSprintCount() }));

import Colors from "../app/brand/colors/page";
import { eraForSprint, eraVars } from "../design";
import { STRIPES } from "../app/brand/colors/stripes";

const TOKENS = ["--era-ground", "--era-ink", "--era-accent", "--era-second", "--era-fill"];

describe("PM-4-9: the colour and stripe key page", () => {
  beforeEach(() => {
    getSprintCount.mockReset().mockResolvedValue(0);
  });

  it("lists every palette token with its name and value", async () => {
    const html = renderToStaticMarkup(await Colors());
    const vars = eraVars(eraForSprint(0));
    for (const token of TOKENS) {
      const name = token.replace("--era-", "");
      expect(html).toContain(`data-element="brand.colors.swatch.${name}"`);
      expect(html).toContain(`>${name}</span>`);
      expect(html).toContain(`>${vars[token]}</span>`);
    }
  });

  it("shows the stripes as a labelled key with a description of each rhythm", async () => {
    const html = renderToStaticMarkup(await Colors());
    expect(html).toContain('data-element="brand.colors.stripes"');
    expect(STRIPES).toHaveLength(4);
    for (const s of STRIPES) {
      expect(html).toContain(`data-element="brand.colors.stripe.${s.key}"`);
      expect(html).toContain(s.rhythm);
    }
  });

  it("marks each swatch as the page's main action, which copies its value", async () => {
    const html = renderToStaticMarkup(await Colors());
    expect(html.match(/data-action="main"/g)).toHaveLength(TOKENS.length);
    expect(html).toContain("Press to copy");
  });
});
