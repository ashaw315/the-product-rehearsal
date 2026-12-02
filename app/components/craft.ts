import type { CSSProperties } from "react";

// The craft shared by the Sprint 4 surfaces. Every value is an era variable or
// a length; no font, weight or colour is named here.

// The era's face and case, without its weight: for text that must stay regular.
export const faceOnly: CSSProperties = {
  fontFamily: "var(--era-face)",
  fontStretch: "var(--era-stretch)",
  textTransform: "var(--era-case)" as CSSProperties["textTransform"],
  letterSpacing: "var(--era-tracking)",
};

// One gentle step of tilt about the top left. The text inside stays level.
export const tilt = (deg: number): CSSProperties => ({
  display: "inline-block",
  transform: `rotate(${deg}deg)`,
  transformOrigin: "left top",
});

// One more step of weight, with the accent bar at the leading edge.
export const heat: CSSProperties = {
  fontWeight: "var(--era-weight)",
  borderLeft: "6px solid var(--era-accent)",
  paddingLeft: "0.75rem",
};

// A button in the era's accent, with its ground as the text colour.
export const actionButton: CSSProperties = {
  display: "inline-block",
  padding: "0.7rem 1.1rem",
  background: "var(--era-accent)",
  color: "var(--era-ground)",
  borderRadius: "var(--era-radius)",
  border: 0,
  textDecoration: "none",
  font: "inherit",
  cursor: "pointer",
};
