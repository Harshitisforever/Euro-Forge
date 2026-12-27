import type { ReactNode } from "react";

/* Scroll motion now lives in MotionLayer, which animates cards and text site-wide. */
export function ScrollReveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={className}>{children}</div>;
}
