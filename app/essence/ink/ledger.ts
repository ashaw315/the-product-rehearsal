// The elements of the homepage, each with the ink it carries (its share of the
// page's ink; the shares sum to 1) and the type size it is set in. The ledger
// and the ink weight section both read this one list.
export const HOME_ELEMENTS = [
  { element: "home.line", label: "The line", ink: 0.18, size: "clamp(2.5rem, 8vw, 6.5rem)" },
  { element: "home.scaffold", label: "The foundation scaffold", ink: 0.31, size: "1.5rem" },
  { element: "home.begin.box", label: "The Begin box", ink: 0.12, size: "clamp(1.4rem, 3vw, 2.25rem)" },
  { element: "home.begin.reading", label: "The plain reading", ink: 0.09, size: "1.05rem" },
  { element: "home.reach", label: "The Reach section", ink: 0.17, size: "clamp(3rem, 8vw, 5rem)" },
  { element: "home.brand-eras", label: "Where the brand has been", ink: 0.13, size: "clamp(1.4rem, 3vw, 2rem)" },
];
