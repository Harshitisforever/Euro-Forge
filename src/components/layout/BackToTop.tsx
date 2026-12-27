"use client";

export function BackToTop() {
  return <button className="back-to-top" onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })} type="button">Back to top</button>;
}
