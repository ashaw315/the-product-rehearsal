import type { CSSProperties } from "react";

// The shared look of the surfaces built in Sprint 7. Every value is an era
// variable (see DESIGN.md), so a new era restyles these pages with the rest of
// the product. No font, weight or hex colour is named here.
export const button: CSSProperties = {
  display: "inline-block",
  background: "var(--era-accent)",
  color: "var(--era-ground)",
  border: "1px solid var(--era-accent)",
  borderRadius: "var(--era-radius)",
  padding: "0.75rem 1.25rem",
  fontFamily: "var(--era-face)",
  fontWeight: "var(--era-weight)",
  textTransform: "var(--era-case)" as CSSProperties["textTransform"],
  letterSpacing: "var(--era-tracking)",
  cursor: "pointer",
  textDecoration: "none",
};

export const rule = "1px solid var(--era-ink)";

export const tile: CSSProperties = {
  background: "var(--era-second)",
  color: "var(--era-ink)",
  padding: "1rem 1.25rem",
};
