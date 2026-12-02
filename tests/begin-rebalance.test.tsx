import { describe, it, expect, vi } from "vitest";
import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";

// Rebalance of /begin: the three option rows span the content column and start
// at the heading's text indent, and the block sits higher so the footer fits
// the first screen. Only placement changes; the elements and their order stay.
// The database is mocked and the motion toolbox is replaced by plain wrappers.

vi.mock("@/lib/db", () => ({ sql: vi.fn() }));

vi.mock("../design/motion", () => {
  function Pass({ children }: { children?: ReactNode }) {
    return <div>{children}</div>;
  }
  function Scene({ children, className }: { children?: ReactNode; className?: string }) {
    return <section className={className}>{children}</section>;
  }
  return {
    MotionRoot: Pass,
    useMotion: () => ({}),
    Scene,
    Pin: Pass,
    Layer: Pass,
    Reveal: Pass,
    SplitText: Pass,
    ScrollColor: Pass,
  };
});

import Begin from "../app/begin/page";

describe("the begin page rebalance (Sprint 1)", () => {
  it("removes the 40rem cap so the option rows span the content column", async () => {
    const html = renderToStaticMarkup(await Begin());
    expect(html).not.toContain("max-width:40rem");
    expect(html.match(/<button/g)?.length).toBe(3);
  });

  it("starts the option rows at the heading's text indent", async () => {
    const html = renderToStaticMarkup(await Begin());
    // The heading carries a 0.5rem rule and var(--space) of padding before its text.
    expect(html).toContain("margin-left:calc(0.5rem + var(--space))");
    expect(html).toContain('data-element="begin.question"');
  });

  it("raises the block: the gaps above the rows and the footer are halved", async () => {
    const html = renderToStaticMarkup(await Begin());
    expect(html).toContain("margin-top:calc(var(--space) / 2)");
    expect(html.match(/data-element="begin\.back"[^>]*>/)?.[0]).toContain("margin-top:calc(var(--space) / 2)");
  });

  it("keeps the footer after the choices, in the same order", async () => {
    const html = renderToStaticMarkup(await Begin());
    expect(html.indexOf('data-element="begin.choices"')).toBeLessThan(html.indexOf('data-element="begin.back"'));
  });
});
