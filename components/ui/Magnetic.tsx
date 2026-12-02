"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "@/lib/gsap";
import { useMediaQuery, HOVER_QUERY } from "@/hooks/useMediaQuery";

type Props = {
  children: ReactNode;
  /** How far the element follows the cursor (0.2 subtle, 0.5 strong). */
  strength?: number;
  className?: string;
};

/**
 * Magnetic hover wrapper. Disabled on touch devices and for reduced-motion users.
 * Wraps the child in an inline-block span, so it works around any button or link.
 */
export default function Magnetic({ children, strength = 0.3, className }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const canHover = useMediaQuery(HOVER_QUERY);

  useEffect(() => {
    const el = ref.current;
    if (!el || !canHover) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const x = gsap.quickTo(el, "x", { duration: 0.6, ease: "elastic.out(1, 0.5)" });
      const y = gsap.quickTo(el, "y", { duration: 0.6, ease: "elastic.out(1, 0.5)" });

      const move = (e: MouseEvent) => {
        const r = el.getBoundingClientRect();
        x((e.clientX - (r.left + r.width / 2)) * strength);
        y((e.clientY - (r.top + r.height / 2)) * strength);
      };
      const leave = () => {
        x(0);
        y(0);
      };

      el.addEventListener("mousemove", move);
      el.addEventListener("mouseleave", leave);
      return () => {
        el.removeEventListener("mousemove", move);
        el.removeEventListener("mouseleave", leave);
      };
    }, el);

    return () => ctx.revert();
  }, [canHover, strength]);

  return (
    <span ref={ref} className={`inline-block will-change-transform ${className ?? ""}`}>
      {children}
    </span>
  );
}
