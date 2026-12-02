"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

type Props = {
  value: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  className?: string;
};

/** Animated number that counts up when scrolled into view. */
export default function Counter({ value, suffix = "", prefix = "", duration = 2, className }: Props) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduce) {
      el.textContent = `${prefix}${value}${suffix}`;
      return;
    }

    // Start from zero immediately so the final number never flashes before counting up.
    el.textContent = `${prefix}0${suffix}`;

    const ctx = gsap.context(() => {
      const state = { v: 0 };
      gsap.to(state, {
        v: value,
        duration,
        ease: "power2.out",
        onUpdate: () => {
          el.textContent = `${prefix}${Math.round(state.v)}${suffix}`;
        },
        scrollTrigger: { trigger: el, start: "top 90%", once: true },
      });
    }, el);

    return () => ctx.revert();
  }, [value, suffix, prefix, duration]);

  // Render the final value on the server so the number is correct without JS.
  return (
    <span ref={ref} className={className} aria-label={`${prefix}${value}${suffix}`}>
      {prefix}
      {value}
      {suffix}
    </span>
  );
}
