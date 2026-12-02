"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { process } from "@/data/site";
import { pad, cn } from "@/lib/utils";
import RevealText from "@/components/ui/RevealText";

/**
 * Process timeline.
 * Left column is sticky (CSS position: sticky, so no pin jank) and shows a big
 * step number that swaps as you scroll. Each step on the right slides in,
 * and the active one is highlighted.
 */
export default function Process() {
  const [active, setActive] = useState(0);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const ol = list.current;
    if (!ol) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const steps = gsap.utils.toArray<HTMLElement>("[data-step]", ol);

    const ctx = gsap.context(() => {
      steps.forEach((step, i) => {
        // Active-step tracking
        ScrollTrigger.create({
          trigger: step,
          start: "top 60%",
          end: "bottom 60%",
          onToggle: (self) => self.isActive && setActive(i),
        });

        // Slide / fade in
        gsap.fromTo(
          step.querySelector("[data-step-inner]"),
          { opacity: 0, x: reduce ? 0 : 60 },
          {
            opacity: 1,
            x: 0,
            duration: reduce ? 0.5 : 1.1,
            ease: "power3.out",
            scrollTrigger: { trigger: step, start: "top 80%", once: true },
          }
        );
      });
    }, ol);

    return () => ctx.revert();
  }, []);

  return (
    <section id="process" className="border-t border-line bg-brown py-24 text-cream md:py-36">
      <div className="container-x grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-x-8">
        {/* Sticky left column */}
        <div className="md:col-span-5">
          <div className="md:sticky md:top-32">
            <p className="eyebrow mb-4 !text-cream/60">How we work</p>
            <h2 className="display text-display-lg">
              <RevealText lines={[{ text: "Our" }, { text: "process", accent: true }]} />
            </h2>

            {/* Big step number (desktop) */}
            <div className="relative mt-12 hidden h-[clamp(8rem,16vw,15rem)] overflow-hidden md:block">
              <AnimatePresence mode="wait">
                <motion.span
                  key={active}
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  exit={{ y: "-100%", opacity: 0 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="display absolute left-0 top-0 block text-[clamp(8rem,16vw,15rem)] leading-[0.85] tracking-[-0.04em] text-cream/95"
                  aria-hidden="true"
                >
                  {pad(active + 1)}
                </motion.span>
              </AnimatePresence>
            </div>

            {/* Progress ticks */}
            <div className="mt-8 hidden gap-2 md:flex" aria-hidden="true">
              {process.map((_, i) => (
                <span
                  key={i}
                  className={cn(
                    "h-px flex-1 transition-colors duration-500",
                    i <= active ? "bg-gradient-to-r from-teal to-leaf" : "bg-cream/20"
                  )}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Steps */}
        <ol ref={list} className="md:col-span-7">
          {process.map((s, i) => (
            <li
              key={s.title}
              data-step
              className="flex min-h-0 border-t border-cream/20 py-10 md:min-h-[62vh] md:py-14"
            >
              {/* data-step-inner is animated by GSAP; the child handles the active highlight */}
              <div data-step-inner className="w-full">
                <div
                  className={cn(
                    "transition-opacity duration-700 ease-luxe",
                    i === active ? "opacity-100" : "md:opacity-40"
                  )}
                >
                  <span className="display text-display-lg leading-none text-cream/30 md:hidden">
                    {pad(i + 1)}
                  </span>
                  <h3 className="display mt-4 text-display-md md:mt-0">{s.title}</h3>
                  <p className="mt-5 max-w-[460px] text-cream/75">{s.text}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
