"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const TEXT = ".section-title, .section-heading .body-copy, .split .body-copy, .split .section-action-row, .split .body-copy + .btn, .page-hero .display, .page-hero .body-copy, .export-map-layout, .help-list, .stat-row:not(.hero-stats)";
const CARDS = ".family-card, .product-card, .photo-card, .manufacturing-stage-card, .cert-card, .leader-card, .event-card, .resource-card, .process-card, .previous-exhibition-list li";
const ZOOM = ".split-photo img";

export function MotionLayer() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(TEXT).forEach((element) => {
        // #product-index is a jump target from the Products menu; keep it still so the landing spot is exact.
        if (element.id === "product-index" || element.closest(".hero, .showcase, .tools-category-page")) return;
        gsap.from(element, { autoAlpha: 0, y: 28, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: element, start: "top 90%", once: true } });
      });

      const cards = gsap.utils.toArray<HTMLElement>(CARDS)// Cards inside the home range accordion start hidden in closed <details>; they get a CSS reveal on open instead.
        .filter((element) => !element.closest(".tools-category-page, .range"));
      gsap.set(cards, { autoAlpha: 0, y: 36 });
      ScrollTrigger.batch(cards, {
        start: "top 94%",
        once: true,
        onEnter: (batch) => gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.7, ease: "power3.out", stagger: 0.07, overwrite: true, clearProps: "transform" }),
      });

      gsap.utils.toArray<HTMLElement>(ZOOM).forEach((image) => {
        gsap.fromTo(image, { scale: 1.14 }, { scale: 1, ease: "none", scrollTrigger: { trigger: image.closest(".split-photo") ?? image, start: "top bottom", end: "center center", scrub: 0.5 } });
      });
    });
    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 600);
    return () => { window.clearTimeout(refresh); context.revert(); };
  }, [pathname]);

  return null;
}
