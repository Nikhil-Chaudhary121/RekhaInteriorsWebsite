"use client";

import { useState } from "react";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { testimonials } from "@/data/site";
import { pad, cn } from "@/lib/utils";
import FadeUp from "@/components/ui/FadeUp";

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Minimal testimonial slider: large quote typography, swipe / drag on touch,
 * arrow buttons and dots for mouse + keyboard. No extra slider library needed.
 */
export default function Testimonials() {
  const [[index, dir], setPage] = useState<[number, number]>([0, 0]);
  const total = testimonials.length;
  const t = testimonials[index];

  const go = (d: number) => setPage(([i]) => [(i + d + total) % total, d]);
  const jump = (i: number) => setPage(([cur]) => [i, i > cur ? 1 : -1]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -60) go(1);
    else if (info.offset.x > 60) go(-1);
  };

  return (
    <section className="border-t border-line py-24 md:py-36" aria-roledescription="carousel" aria-label="Client testimonials">
      <div className="container-x">
        <p className="eyebrow mb-10 md:mb-16">Kind words</p>

        <FadeUp>
          <div className="relative min-h-[360px] md:min-h-[420px]" aria-live="polite">
            <AnimatePresence mode="wait" custom={dir}>
              <motion.figure
                key={index}
                custom={dir}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={onDragEnd}
                initial={{ opacity: 0, x: dir >= 0 ? 60 : -60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: dir >= 0 ? -60 : 60 }}
                transition={{ duration: 0.7, ease }}
                className="cursor-grab touch-pan-y active:cursor-grabbing"
              >
                <blockquote>
                  <p className="accent-serif text-[clamp(1.75rem,1rem+3.6vw,4.25rem)] leading-[1.12]">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </blockquote>
                <figcaption className="mt-10 flex flex-col gap-1">
                  <span className="display text-base tracking-[0.08em]">{t.name}</span>
                  <span className="text-sm text-tan">{t.meta}</span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>
        </FadeUp>

        <div className="mt-10 flex items-center justify-between border-t border-line pt-6">
          <div className="flex items-center gap-3" role="tablist" aria-label="Choose testimonial">
            {testimonials.map((x, i) => (
              <button
                key={x.name}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Testimonial ${i + 1} of ${total}`}
                onClick={() => jump(i)}
                className="flex h-12 items-center"
              >
                <span
                  className={cn(
                    "block h-px transition-all duration-500 ease-luxe",
                    i === index ? "w-12 bg-brown" : "w-6 bg-brown/30"
                  )}
                />
              </button>
            ))}
            <span className="eyebrow ml-2 tabular-nums">
              {pad(index + 1)} / {pad(total)}
            </span>
          </div>

          <div className="flex gap-2">
            {[-1, 1].map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => go(d)}
                aria-label={d < 0 ? "Previous testimonial" : "Next testimonial"}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-brown/30 transition-colors duration-300 hover:bg-brown hover:text-cream"
              >
                <span aria-hidden="true">{d < 0 ? "←" : "→"}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
