// The homepage's sections in page order. Each anchor is the id of the section on
// the homepage, and the scroll map links to it.
export type HomeSection = { anchor: string; line: string };

export const HOME_SECTIONS: HomeSection[] = [
  { anchor: "foundation", line: "The foundation card and the brand's first decisions." },
  { anchor: "reading", line: "Three plain lines and a button to begin." },
  { anchor: "reach", line: "The product's own numbers, with a link to give reach." },
  { anchor: "brand-eras", line: "A link to the brand's eras, oldest first." },
  { anchor: "footer", line: "Links to the ink ledger and to where you are." },
];
