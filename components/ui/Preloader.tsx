"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useReady } from "@/lib/ready";
import { LogoMark } from "./Logo";

/**
 * Brand mark + 0-100 counter, then a curtain lifts to reveal the hero.
 * Calls setReady(true) the moment the curtain starts moving so hero
 * animations play underneath it.
 */
export default function Preloader() {
  const { setReady } = useReady();
  const root = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = root.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const state = { v: 0 };
      const tl = gsap.timeline();

      if (reduce) {
        // Simple fade, no counter theatre.
        tl.to(el, { opacity: 0, duration: 0.5, delay: 0.3, onStart: () => setReady(true) });
        tl.set(el, { display: "none" });
        return;
      }

      tl.from(".pl-mark", { opacity: 0, y: 16, duration: 0.8, ease: "power3.out" })
        .to(
          state,
          {
            v: 100,
            duration: 2,
            ease: "power2.inOut",
            onUpdate: () => {
              if (count.current) count.current.textContent = String(Math.round(state.v));
              if (bar.current) bar.current.style.transform = `scaleX(${state.v / 100})`;
            },
          },
          0.1
        )
        .to(".pl-content", { opacity: 0, y: -24, duration: 0.5, ease: "power2.in" }, ">0.15")
        .add(() => setReady(true), ">-0.1")
        .to(el, { yPercent: -100, duration: 1.1, ease: "power4.inOut" }, "<")
        .set(el, { display: "none" });
    }, el);

    return () => ctx.revert();
  }, [setReady]);

  return (
    <div
      ref={root}
      role="status"
      aria-label="Loading"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-brown text-cream"
    >
      <div className="pl-content flex flex-col items-center">
        <div className="pl-mark flex flex-col items-center gap-5">
          <LogoMark size={56} />
          <span className="display text-sm tracking-[0.5em]">REKHA</span>
        </div>
        <div className="mt-14 w-[min(240px,60vw)]">
          <div className="h-px w-full bg-cream/20">
            <div ref={bar} className="h-px origin-left bg-cream" style={{ transform: "scaleX(0)" }} />
          </div>
        </div>
      </div>
      <div className="absolute bottom-6 right-[var(--gutter)] flex items-baseline gap-1 tabular-nums">
        <span ref={count} className="display text-display-lg leading-none">0</span>
        <span className="eyebrow !text-cream/60">%</span>
      </div>
    </div>
  );
}
