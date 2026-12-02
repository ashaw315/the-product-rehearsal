import { describe, it, expect, vi } from "vitest";
import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";

// Sprint 1, PM-1-3: /begin asks one question with three fixed choices, and
// the begin-choices collection holds only counts for them. The database is
// mocked; nothing needs a browser.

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
import { CHOICES } from "../app/begin/choices";
import declared from "../app/collections.json";
import { declarationProblem } from "../lib/store";

describe("the begin page (PM-1-3)", () => {
  it("asks one question", async () => {
    const html = renderToStaticMarkup(await Begin());
    expect(html).toContain("What brought you here today?</h1>");
    expect(html.match(/<h1/g)?.length).toBe(1);
  });

  it("offers exactly the three fixed choices, each a main action", async () => {
    const html = renderToStaticMarkup(await Begin());
    expect(html.match(/<button/g)?.length).toBe(3);
    expect(html.match(/data-action="main"/g)?.length).toBe(3);
    for (const label of ["Look around", "Read the record", "Build something"]) expect(html).toContain(label);
  });

  it("links back to the homepage", async () => {
    const html = renderToStaticMarkup(await Begin());
    expect(html).toContain('data-element="begin.back"');
    expect(html).toContain('href="/"');
  });

  it("uses the begin-choices collection, declared with the same three choices", () => {
    const c = (declared.collections as Record<string, { kind: string; choices?: string[] }>)["begin-choices"];
    expect(c.kind).toBe("choice");
    expect(c.choices).toEqual(CHOICES.map((x) => x.value));
    expect(c.choices!.length).toBeLessThanOrEqual(3);
    expect(declarationProblem("begin-choices", c as never)).toBeNull();
  });
});
