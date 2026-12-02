"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";
import { gsap, EASE } from "@/lib/gsap";
import { useReady } from "@/lib/ready";
import { cn } from "@/lib/utils";

type Props = {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  delay?: number;
  y?: number;
  /** Animate each direct child with a stagger instead of the wrapper. */
  stagger?: number;
  trigger?: "scroll" | "ready";
};

/**
 * Fade + translate in on enter. Transform and opacity only.
 * The `fx-hide` class hides content before hydration, so there is no flash.
 */
export default function FadeUp({
  children,
  className,
  as: Tag = "div",
  delay = 0,
  y = 40,
  stagger,
  trigger = "scroll",
}: Props) {
  const ref = useRef<HTMLElement>(null);
  const { ready } = useReady();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (trigger === "ready" && !ready) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targets = stagger ? Array.from(el.children) : [el];

    const ctx = gsap.context(() => {
      if (stagger) gsap.set(el, { opacity: 1 });
      gsap.fromTo(
        targets,
        { opacity: 0, y: reduce ? 0 : y },
        {
          opacity: 1,
          y: 0,
          duration: reduce ? 0.5 : 1,
          ease: EASE,
          delay,
          stagger: stagger ?? 0,
          scrollTrigger:
            trigger === "scroll" ? { trigger: el, start: "top 88%", once: true } : undefined,
        }
      );
    }, el);

    return () => ctx.revert();
  }, [ready, trigger, delay, y, stagger]);

  return (
    <Tag ref={ref} className={cn("fx-hide", className)}>
      {children}
    </Tag>
  );
}
