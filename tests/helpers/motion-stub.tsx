import type { ReactNode } from "react";

// The motion toolbox replaced by plain wrappers, so a page renders to markup
// in tests with no browser, no gsap and no smooth scrolling.
type Props = { children?: ReactNode; className?: string };

export function MotionRoot({ children }: Props) {
  return <div>{children}</div>;
}
export function useMotion() {
  return {};
}
export function Scene({ children, className }: Props) {
  return <section className={className}>{children}</section>;
}
export function Pin({ children }: Props) {
  return <div>{children}</div>;
}
export function Layer({ children }: Props) {
  return <div>{children}</div>;
}
export function Reveal({ children }: Props) {
  return <div>{children}</div>;
}
export function SplitText({ text }: { text: string }) {
  return <h2>{text}</h2>;
}
export function ScrollColor({ children }: Props) {
  return <div>{children}</div>;
}
