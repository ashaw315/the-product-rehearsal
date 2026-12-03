// Every page of the product, as a path. The page-visits collection in
// app/collections.json lists the same paths as its choices; a test keeps the two
// in step. Plain data, so server pages can import it.
export const PRODUCT_PAGES = [
  "/",
  "/begin",
  "/begin/tally",
  "/begin/tally/result",
  "/reach",
  "/reach/choose",
  "/reach/first",
  "/reach/sizes",
  "/brand/eras",
  "/brand/weight",
  "/brand/colors",
  "/brand/colors/check",
  "/essence/ink",
  "/essence/sizes",
];

// A page path as a data-element name: "/" is home, "/reach/sizes" is reach-sizes.
export function pageSlug(path: string): string {
  return path === "/" ? "home" : path.slice(1).replace(/\//g, "-");
}
