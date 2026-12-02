"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap, EASE } from "@/lib/gsap";
import { hero } from "@/data/site";
import { useReady } from "@/lib/ready";
import RevealText from "@/components/ui/RevealText";
import FadeUp from "@/components/ui/FadeUp";
import Button from "@/components/ui/Button";

/**
 * Full-viewport hero. Uses 100svh so mobile browser bars don't cause jumps.
 * Image: slow zoom-out on load + parallax on scroll.
 */
export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const img = useRef<HTMLDivElement>(null);
  const { ready } = useReady();

  // Scroll parallax (starts immediately, independent of the preloader)
  useEffect(() => {
    const el = root.current;
    const target = img.current;
    if (!el || !target) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.to(target, {
        yPercent: 10,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  // Slow zoom-out once the curtain lifts
  useEffect(() => {
    const target = img.current?.firstElementChild as HTMLElement | null;
    if (!ready || !target) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tween = gsap.fromTo(target, { scale: 1.18 }, { scale: 1, duration: 2.8, ease: EASE });
    return () => {
      tween.kill();
    };
  }, [ready]);

  return (
    <section
      id="top"
      ref={root}
      className="relative h-[100svh] min-h-[600px] overflow-hidden bg-ink text-cream"
    >
      {/* Background image */}
      <div ref={img} className="absolute inset-x-0 -top-[10%] h-[120%] will-change-transform">
        <div className="relative h-full w-full will-change-transform">
          <Image
            src={hero.image}
            alt={hero.imageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
      </div>
      {/* Scrim for text legibility */}
      <div aria-hidden="true" className="absolute inset-0 bg-ink/25" />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-ink/65 to-transparent"
      />

      {/* Content */}
      <div className="container-x relative z-10 flex h-full flex-col justify-end pb-10 pt-28 md:pb-14">
        <FadeUp trigger="ready" delay={0.2} y={16}>
          <p className="accent-serif mb-4 text-[1.15rem] text-cream/90 md:mb-6 md:text-[1.5rem]">
            {hero.eyebrow}
          </p>
        </FadeUp>

        <h1 className="display text-display-hero">
          <RevealText lines={hero.lines} trigger="ready" delay={0.25} stagger={0.14} />
        </h1>

        <div className="mt-8 grid grid-cols-1 items-end gap-8 md:mt-12 md:grid-cols-12">
          <FadeUp trigger="ready" delay={0.9} className="md:col-span-5 lg:col-span-4">
            <p className="max-w-[360px] text-[0.95rem] leading-relaxed text-cream/85">
              {hero.paragraph}
            </p>
          </FadeUp>

          <FadeUp
            trigger="ready"
            delay={1.05}
            className="flex md:col-span-7 md:justify-end lg:col-span-8"
          >
            <Button href="#quote" variant="light" className="w-full md:w-auto">
              {hero.cta}
            </Button>
          </FadeUp>
        </div>

        {/* Scroll cue */}
        <div
          aria-hidden="true"
          className="absolute bottom-14 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 lg:flex"
        >
          <span className="eyebrow !text-cream/70">Scroll</span>
          <span className="relative block h-12 w-px overflow-hidden bg-cream/25">
            <span className="absolute inset-0 animate-scrollcue bg-cream" />
          </span>
        </div>
      </div>
    </section>
  );
}
