// The homepage's elements, in page order, with the copy each one carries and the
// type size and weight the homepage sets it at. Ink is measured as the copy's
// length in characters: the ledger reads it from here, so it never changes lib/.
export type HomeElement = { id: string; name: string; size: string; weight: string; copy: string };

export const HOME_ELEMENTS: HomeElement[] = [
  { id: "home.line", name: "The line", size: "clamp(2.5rem, 8vw, 6.5rem)", weight: "era weight", copy: "Built for what comes next." },
  { id: "home.scaffold.update", name: "Foundation, Sprint 0", size: "1.05rem", weight: "regular", copy: "Foundation, Sprint 0" },
  {
    id: "home.scaffold.brand.update",
    name: "Foundation card",
    size: "1.5rem",
    weight: "era weight",
    copy: "The foundation card stays square to the grid, in one solid color, with one line of type and no tilt.",
  },
  { id: "home.scaffold.growth", name: "Growth update", size: "2.25rem", weight: "regular", copy: "This card marks the foundation the product was built on." },
  { id: "home.reading", name: "Plain reading", size: "1.05rem", weight: "regular", copy: "This page is the product's record, built in public." },
  { id: "home.reach", name: "Reach", size: "2.5rem", weight: "regular", copy: "North star, Engagement, Velocity, Features" },
  { id: "home.brand-eras", name: "Where the brand has been", size: "1.05rem", weight: "regular", copy: "The eras page lists each brand restatement." },
  { id: "home.footer", name: "Footer links", size: "1.05rem", weight: "regular", copy: "Ink and sizes, Where you are" },
];
