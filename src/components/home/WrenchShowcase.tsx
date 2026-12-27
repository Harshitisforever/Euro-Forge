"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const WrenchScene = dynamic(() => import("@/components/home/WrenchScene").then((module) => module.WrenchScene), { ssr: false });

const captions = [
  { title: "Cross wheel wrench", copy: "One of eight Euro Forge product families." },
  { title: "Four socket ends. One tool.", copy: "Welded construction, with reinforced options." },
  { title: "Built for real wheel work", copy: "For roadside, fleet and workshop use." },
];

function hasWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

export function WrenchShowcase() {
  const root = useRef<HTMLElement>(null);
  const progress = useRef(0);
  const pointer = useRef({ x: 0, y: 0 });
  const [canRender, setCanRender] = useState(false);
  const [active, setActive] = useState(false);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setStill(reduced);
    setCanRender(hasWebGL());

    const observer = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting && !reduced), { rootMargin: "200px 0px" });
    observer.observe(element);

    const onPointer = (event: PointerEvent) => {
      pointer.current = { x: (event.clientX / window.innerWidth) * 2 - 1, y: (event.clientY / window.innerHeight) * 2 - 1 };
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    let context: gsap.Context | undefined;
    if (!reduced) {
      context = gsap.context(() => {
        const items = gsap.utils.toArray<HTMLElement>(".showcase-caption");
        gsap.set(items, { autoAlpha: 0, y: 24 });
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: element,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.6,
            onUpdate: (self) => { progress.current = self.progress; },
          },
        });
        items.forEach((item, index) => {
          timeline.to(item, { autoAlpha: 1, y: 0, duration: 0.4 }, index * 1.2);
          if (index < items.length - 1) timeline.to(item, { autoAlpha: 0, y: -24, duration: 0.35 }, index * 1.2 + 0.8);
        });
        timeline.fromTo(".showcase-cta", { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.4 }, (items.length - 1) * 1.2 + 0.3);
      }, element);
    }

    return () => {
      observer.disconnect();
      window.removeEventListener("pointermove", onPointer);
      context?.revert();
    };
  }, []);

  return <section aria-labelledby="showcase-title" className={`showcase${still ? " is-still" : ""}`} ref={root}>
    <div className="showcase-sticky">
      <div aria-hidden="true" className="showcase-canvas">
        {canRender ? <WrenchScene active={active} pointer={pointer} progress={progress} /> : null}
      </div>
      <div className="shell showcase-copy">
        <h2 className="sr-only" id="showcase-title">Euro Forge cross wheel wrench</h2>
        <div className="showcase-captions">
          {captions.map((caption) => <div className="showcase-caption" key={caption.title}>
            <p className="showcase-caption-title">{caption.title}</p>
            <p className="showcase-caption-copy">{caption.copy}</p>
          </div>)}
        </div>
        <Link className="text-link showcase-cta" href="/products?family=cross-wheel#product-index">See cross wheel wrenches</Link>
      </div>
    </div>
  </section>;
}
