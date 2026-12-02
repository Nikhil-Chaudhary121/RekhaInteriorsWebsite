"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "@/lib/gsap";
import { projects } from "@/data/site";
import { pad } from "@/lib/utils";
import RevealText from "@/components/ui/RevealText";

/**
 * Featured projects.
 * - Desktop (>=1024px, motion allowed): section is PINNED and the track scrolls
 *   horizontally, driven by vertical scroll (GSAP ScrollTrigger).
 * - Mobile / tablet / reduced motion: no pinning, a native swipeable row
 *   with scroll-snap. This avoids pinned-section jank on touch devices.
 */
export default function Portfolio() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sec = section.current;
    const tr = track.current;
    if (!sec || !tr) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const distance = () => Math.max(0, tr.scrollWidth - window.innerWidth);

      gsap.to(tr, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: sec,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`;
          },
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="projects"
      ref={section}
      className="relative overflow-hidden border-t border-line bg-cream py-24 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:py-0"
    >
      <div className="container-x mb-10 flex items-end justify-between gap-6 md:mb-14">
        <div>
          <p className="eyebrow mb-4">Featured projects</p>
          <h2 className="display text-display-lg">
            <RevealText lines={[{ text: "Selected" }, { text: "work", accent: true }]} />
          </h2>
        </div>
        <p className="eyebrow hidden pb-2 md:block">
          {pad(1)} – {pad(projects.length)}
        </p>
      </div>

      {/* Track */}
      <ul
        ref={track}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--gutter)] pb-4 [-ms-overflow-style:none] [scrollbar-width:none] md:gap-6 [&::-webkit-scrollbar]:hidden motion-safe:lg:w-max motion-safe:lg:snap-none motion-safe:lg:overflow-visible motion-safe:lg:will-change-transform"
        aria-label="Featured projects"
      >
        {projects.map((p, i) => (
          <li
            key={p.title}
            data-cursor="View"
            className="group w-[82vw] shrink-0 snap-center sm:w-[78vw] md:w-[52vw] lg:w-[34vw] xl:w-[30vw]"
          >
            <article>
              <div className="relative aspect-[4/5] w-full overflow-hidden lg:aspect-[5/4]">
                <Image
                  src={p.image}
                  alt={`${p.title}, ${p.type}, ${p.location}`}
                  fill
                  sizes="(min-width: 1280px) 30vw, (min-width: 1024px) 34vw, (min-width: 768px) 52vw, 82vw"
                  className="object-cover transition-transform duration-[1200ms] ease-luxe group-hover:scale-105"
                />
              </div>
              <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                  <h3 className="display text-display-sm">{p.title}</h3>
                  <p className="mt-2 text-sm text-tan">
                    {p.type} · {p.location}
                  </p>
                </div>
                <span className="eyebrow tabular-nums">{pad(i + 1)}</span>
              </div>
            </article>
          </li>
        ))}
        {/* trailing spacer so the last card can settle with breathing room */}
        <li aria-hidden="true" className="w-px shrink-0 lg:w-[8vw]" />
      </ul>

      {/* Progress line (pinned mode only) */}
      <div className="container-x mt-8 hidden motion-safe:lg:block">
        <div className="h-px w-full bg-line">
          <div ref={bar} className="h-px origin-left scale-x-0 bg-brown" />
        </div>
      </div>
    </section>
  );
}
