"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { gsap } from "@/lib/gsap";
import { services } from "@/data/site";
import { useMediaQuery, HOVER_QUERY } from "@/hooks/useMediaQuery";
import { pad, cn } from "@/lib/utils";
import RevealText from "@/components/ui/RevealText";
import FadeUp from "@/components/ui/FadeUp";

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Services list.
 * - Desktop (mouse): hovering a row shows a preview image that follows the cursor.
 * - Touch / small screens: accessible accordion with the image inside.
 */
export default function Services() {
  const canHover = useMediaQuery(HOVER_QUERY);
  const [active, setActive] = useState<number | null>(null); // hovered row (desktop)
  const [open, setOpen] = useState<number | null>(0); // open row (accordion)
  const section = useRef<HTMLElement>(null);
  const preview = useRef<HTMLDivElement>(null);

  // Preview follows the cursor (transform only, via quickTo).
  useEffect(() => {
    const el = preview.current;
    if (!el || !canHover) return;
    const ctx = gsap.context(() => {
      gsap.set(el, { xPercent: -50, yPercent: -50 });
      const x = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3.out" });
      const y = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3.out" });
      const move = (e: MouseEvent) => {
        x(e.clientX + 40);
        y(e.clientY);
      };
      window.addEventListener("mousemove", move, { passive: true });
      return () => window.removeEventListener("mousemove", move);
    });
    return () => ctx.revert();
  }, [canHover]);

  return (
    <section id="services" ref={section} className="border-t border-line py-24 md:py-36">
      <div className="container-x">
        <div className="mb-12 grid grid-cols-1 gap-6 md:mb-20 md:grid-cols-12 md:gap-x-8">
          <p className="eyebrow md:col-span-3">What we do</p>
          <h2 className="display text-display-lg md:col-span-9">
            <RevealText
              lines={[
                { text: "Design that" },
                { text: "builds", accent: true },
                { text: "the whole home" },
              ]}
            />
          </h2>
        </div>

        <FadeUp>
          <ul className="border-t border-line" onMouseLeave={() => setActive(null)}>
            {services.map((s, i) => {
              const isOpen = open === i;
              const dim = canHover && active !== null && active !== i;
              return (
                <li key={s.title} className="border-b border-line">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={canHover ? undefined : isOpen}
                      aria-controls={`svc-${i}`}
                      onMouseEnter={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      onBlur={() => setActive(null)}
                      onClick={() => !canHover && setOpen(isOpen ? null : i)}
                      className={cn(
                        "group flex min-h-[72px] w-full items-center justify-between gap-6 py-5 text-left transition-opacity duration-500 ease-luxe md:py-8",
                        dim && "opacity-30"
                      )}
                    >
                      <span className="flex items-baseline gap-5 md:gap-10">
                        <span className="eyebrow w-6 tabular-nums">{pad(i + 1)}</span>
                        <span className="display text-display-md transition-transform duration-500 ease-luxe md:group-hover:translate-x-3">
                          {s.title}
                        </span>
                      </span>
                      {/* plus / arrow indicator */}
                      <span
                        aria-hidden="true"
                        className="relative block h-5 w-5 shrink-0 text-tan transition-colors group-hover:text-teal"
                      >
                        <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-current" />
                        <span
                          className={cn(
                            "absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-current transition-transform duration-500 ease-luxe",
                            !canHover && isOpen && "scale-y-0"
                          )}
                        />
                      </span>
                    </button>
                  </h3>

                  {/* Accordion body (touch / small screens only) */}
                  {!canHover && (
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`svc-${i}`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.6, ease }}
                          className="overflow-hidden"
                        >
                          <div className="pb-8">
                            <div className="relative mb-5 aspect-[4/3] w-full overflow-hidden">
                              <Image
                                src={s.image}
                                alt={`${s.title} project by REKHA Interiors`}
                                fill
                                sizes="100vw"
                                className="object-cover"
                              />
                            </div>
                            <p className="max-w-[480px] text-brown/80">{s.blurb}</p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </li>
              );
            })}
          </ul>
        </FadeUp>
      </div>

      {/* Cursor-following preview (desktop only) */}
      {canHover && (
        <div
          ref={preview}
          aria-hidden="true"
          className="pointer-events-none fixed left-0 top-0 z-30 will-change-transform"
        >
          <div
            className={cn(
              "relative h-[340px] w-[260px] overflow-hidden transition-[opacity,transform] duration-500 ease-luxe",
              active === null ? "scale-90 opacity-0" : "scale-100 opacity-100"
            )}
            style={{ clipPath: "inset(0)" }}
          >
            {services.map((s, i) => (
              <Image
                key={s.title}
                src={s.image}
                alt=""
                fill
                sizes="260px"
                className={cn(
                  "object-cover transition-opacity duration-500 ease-luxe",
                  active === i ? "opacity-100" : "opacity-0"
                )}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
