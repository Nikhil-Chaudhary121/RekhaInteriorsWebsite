"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap, EASE } from "@/lib/gsap";
import { cn } from "@/lib/utils";

type Props = {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** Parallax travel as % of the image height (5-10 feels premium). */
  strength?: number;
  /** Clip-path reveal on enter. */
  reveal?: boolean;
  /** Extra classes for the <img>. */
  imgClassName?: string;
};

/**
 * Image with light vertical parallax and an optional clip-path reveal.
 * The image is oversized (scale 1.2) so parallax never exposes empty edges.
 * Give the wrapper its size via className (e.g. "aspect-[4/5]" or "h-full").
 */
export default function ParallaxImage({
  src,
  alt,
  className,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority,
  strength = 8,
  reveal = false,
  imgClassName,
}: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const w = wrap.current;
    const i = inner.current;
    if (!w || !i) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (reveal) {
        gsap.fromTo(
          w,
          { clipPath: reduce ? "inset(0% 0% 0% 0%)" : "inset(12% 12% 12% 12%)", opacity: reduce ? 0 : 1 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            duration: 1.4,
            ease: "power3.inOut",
            scrollTrigger: { trigger: w, start: "top 85%", once: true },
          }
        );
        if (!reduce) {
          gsap.fromTo(
            i,
            { scale: 1.35 },
            {
              scale: 1.2,
              duration: 1.8,
              ease: EASE,
              scrollTrigger: { trigger: w, start: "top 85%", once: true },
            }
          );
        }
      }

      if (!reduce) {
        gsap.fromTo(
          i,
          { yPercent: -strength },
          {
            yPercent: strength,
            ease: "none",
            scrollTrigger: { trigger: w, start: "top bottom", end: "bottom top", scrub: true },
          }
        );
      }
    }, w);

    return () => ctx.revert();
  }, [reveal, strength]);

  return (
    <div ref={wrap} className={cn("relative overflow-hidden", className)}>
      <div ref={inner} className="absolute inset-0 scale-[1.2] will-change-transform">
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className={cn("object-cover", imgClassName)}
        />
      </div>
    </div>
  );
}
