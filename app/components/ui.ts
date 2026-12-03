import type { CSSProperties } from "react";

// The shared button skin. It is built only from the current era's variables,
// so a button always meets the brand the visitor is in: no named face, weight
// or colour here, and no shadow or transparency.
export const buttonStyle: CSSProperties = {
  display: "inline-block",
  padding: "0.7rem 1.25rem",
  background: "var(--era-accent)",
  color: "var(--era-ground)",
  border: "1px solid var(--era-ink)",
  borderRadius: "0",
  fontFamily: "var(--era-face)",
  fontWeight: "var(--era-weight)",
  textDecoration: "none",
  cursor: "pointer",
  font: "inherit",
};

// A row of counts, one line each, flush to the column.
export const rowStyle: CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  gap: "1.5rem",
  borderBottom: "1px solid var(--era-ink)",
  padding: "0.6rem 0",
};
