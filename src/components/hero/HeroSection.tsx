"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { TradeFairBanner } from "@/components/hero/TradeFairBanner";
import type { TradeFair } from "@/data/trade-fairs";

export function HeroSection({ event }: { event?: TradeFair }) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = root.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const context = gsap.context(() => {
      const intro = gsap.timeline({ defaults: { ease: "power4.out" } });
      intro.from(".hero-word", { yPercent: 110, duration: 1, stagger: 0.06 }, 0.1)
        .from(".hero-reveal", { autoAlpha: 0, y: 18, duration: 0.7, stagger: 0.08, ease: "power3.out" }, 0.45);
      gsap.to(".hero-main", {
        scale: 0.92,
        autoAlpha: 0,
        y: -60,
        ease: "none",
        scrollTrigger: { trigger: element, start: "top top", end: "bottom top", scrub: 0.4 },
      });
    }, element);
    return () => context.revert();
  }, []);

  return <section className="hero" id="top" ref={root}>
    <div className="shell hero-main">
      {event && <TradeFairBanner event={event} />}
      <h1 className="hero-title"><span className="hero-word-mask"><span className="hero-word">Automotive</span></span>{" "}<span className="hero-word-mask"><span className="hero-word">hand</span></span>{" "}<span className="hero-word-mask"><span className="hero-word">tools,</span></span>{" "}<span className="hero-word-mask"><span className="hero-word">made</span></span>{" "}<span className="hero-word-mask"><span className="hero-word">in</span></span>{" "}<span className="hero-word-mask"><span className="hero-word">India</span></span></h1>
      <p className="hero-description hero-reveal">Wheel wrenches, sockets, drive and workshop tools. Manufactured and exported from Jalandhar since 2007.</p>
      <div className="hero-actions hero-reveal">
        <Link className="btn btn-primary" href="/products">Explore the range</Link>
        <Link className="btn" href="/contact">Start an enquiry</Link>
      </div>
    </div>
    <div className="shell hero-lower hero-reveal">
      <dl className="stat-row hero-stats">
        <div className="stat"><dt>Established</dt><dd>2007</dd></div>
        <div className="stat"><dt>Catalogue range</dt><dd>EF 100–138</dd></div>
        <div className="stat"><dt>Certified</dt><dd>ISO 9001 · 45001</dd></div>
      </dl>
    </div>
  </section>;
}
