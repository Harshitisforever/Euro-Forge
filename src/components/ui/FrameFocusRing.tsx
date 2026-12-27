"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Shows a focus ring around an embedded frame: focus inside a frame's own document is invisible to CSS and to React focus events. */
export function FrameFocusRing({ children, className = "" }: { children: ReactNode; className?: string }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const update = () => {
      const element = root.current;
      if (!element) return;
      const active = document.activeElement;
      element.dataset.focused = String(Boolean(active && active.tagName === "IFRAME" && element.contains(active)));
    };
    const deferUpdate = () => window.setTimeout(update, 0);
    window.addEventListener("blur", deferUpdate);
    window.addEventListener("focus", update);
    document.addEventListener("focusin", update);
    document.addEventListener("focusout", deferUpdate);
    return () => {
      window.removeEventListener("blur", deferUpdate);
      window.removeEventListener("focus", update);
      document.removeEventListener("focusin", update);
      document.removeEventListener("focusout", deferUpdate);
    };
  }, []);

  return <div className={className} data-focused="false" ref={root}>{children}</div>;
}
