"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { showcaseTools } from "@/components/home/showcaseTools";

gsap.registerPlugin(ScrollTrigger);

const ToolScene = dynamic(() => import("@/components/home/ToolScene").then((module) => module.ToolScene), { ssr: false });

const COUNT = showcaseTools.length;

function hasWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

export function ToolShowcase() {
  const root = useRef<HTMLElement>(null);
  const tabs = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const pointer = useRef({ x: 0, y: 0 });
  const [webgl, setWebgl] = useState<boolean | null>(null);
  const [active, setActive] = useState(false);
  const [still, setStill] = useState(false);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setStill(reduced);
    setWebgl(hasWebGL());

    const observer = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting && !reduced), { rootMargin: "200px 0px" });
    observer.observe(element);

    const onPointer = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      pointer.current = { x: (event.clientX / window.innerWidth) * 2 - 1, y: (event.clientY / window.innerHeight) * 2 - 1 };
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    const trigger = reduced ? undefined : ScrollTrigger.create({
      trigger: element,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        progress.current = self.progress;
        setIndex(Math.min(COUNT - 1, Math.floor(self.progress * COUNT)));
      },
    });

    return () => {
      observer.disconnect();
      window.removeEventListener("pointermove", onPointer);
      trigger?.kill();
    };
  }, []);

  // Keep the current tab in view where the row scrolls sideways, without moving the page.
  useEffect(() => {
    const row = tabs.current;
    const tab = row?.children[index] as HTMLElement | undefined;
    if (row && tab) row.scrollTo({ left: tab.offsetLeft - (row.clientWidth - tab.clientWidth) / 2, behavior: still ? "auto" : "smooth" });
  }, [index, still]);

  function goTo(next: number) {
    const element = root.current;
    if (!element) return;
    if (still) {
      setIndex(next);
      return;
    }
    // Lands just after the tool's own movement has finished.
    const top = element.getBoundingClientRect().top + window.scrollY;
    const distance = element.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + distance * ((next + 0.74) / COUNT) });
  }

  return <section aria-labelledby="showcase-title" className={`showcase${still ? " is-still" : ""}`} ref={root} style={{ "--showcase-count": COUNT } as CSSProperties}>
    <div className="showcase-sticky">
      <div aria-hidden="true" className="showcase-canvas">
        {webgl ? <ToolScene active={active} index={index} pointer={pointer} progress={progress} still={still} /> : null}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {webgl === false ? <img alt="" className="showcase-photo" src={encodeURI(showcaseTools[index].photo)} /> : null}
      </div>
      <div className="shell showcase-copy">
        <h2 className="sr-only" id="showcase-title">Euro Forge automotive tools</h2>
        <div className="showcase-captions">
          {showcaseTools.map((tool, order) => <div className={`showcase-caption${order === index ? " is-current" : ""}${order < index ? " is-past" : ""}`} key={tool.id}>
            <h3 className="showcase-caption-title">{tool.title}</h3>
            <p className="showcase-caption-copy">{tool.copy}</p>
            <Link className="text-link showcase-cta" href={`/products?family=${tool.family}#product-index`}>{tool.link}</Link>
          </div>)}
        </div>
        <div aria-label="Choose a tool to view" className="showcase-tabs" ref={tabs} role="group">
          {showcaseTools.map((tool, order) => <button aria-current={order === index ? "true" : undefined} className="showcase-tab" key={tool.id} onClick={() => goTo(order)} type="button">{tool.tab}</button>)}
        </div>
      </div>
    </div>
  </section>;
}
