import { describe, it, expect, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

// Sprint 3, PM-3-2: the /begin page asks one question with three fixed choices,
// and links back to the homepage. The browser's send() is mocked, so nothing
// needs a database or a browser.

vi.mock("@/lib/store-client", () => ({
  send: vi.fn(() => Promise.resolve({ total: 0, choices: {} })),
  read: vi.fn(() => Promise.resolve({ total: 0, choices: {} })),
}));

import Begin from "../app/begin/page";
import { BEGIN_CHOICES } from "../app/begin/choices";
import declared from "../app/collections.json";

const html = () => renderToStaticMarkup(Begin());

describe("the begin flow (PM-3-2)", () => {
  it("asks one question at heading size", () => {
    const markup = html();
    expect(markup).toContain('data-element="begin.question"');
    expect(markup).toContain("What brought you here today?");
    expect(markup.match(/What brought you here today\?/g)).toHaveLength(1);
  });

  it("offers exactly three fixed choices: look around, read the record, build something", () => {
    const markup = html();
    expect(BEGIN_CHOICES.map((c) => c.value)).toEqual(["look around", "read the record", "build something"]);
    for (const label of ["Look around", "Read the record", "Build something"]) expect(markup).toContain(`>${label}</button>`);
    expect(markup.match(/<button/g)).toHaveLength(3);
  });

  it("makes each choice the page's main action", () => {
    expect(html().match(/data-action="main"/g)).toHaveLength(3);
  });

  it("has no text field: the page takes no free text", () => {
    expect(html()).not.toMatch(/<input|<textarea/);
  });

  it("links back to the homepage", () => {
    expect(html()).toContain('href="/"');
    expect(html()).toContain("Back to the homepage");
  });

  it("declares begin-choices with exactly the three choices and no free text", () => {
    const c = (declared.collections as Record<string, { kind: string; choices?: string[] }>)["begin-choices"];
    expect(c.kind).toBe("choice");
    expect(c.choices).toEqual(["look around", "read the record", "build something"]);
  });
});
