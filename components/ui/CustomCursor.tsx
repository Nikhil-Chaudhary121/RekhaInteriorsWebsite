"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { useMediaQuery, HOVER_QUERY } from "@/hooks/useMediaQuery";

/**
 * Desktop-only custom cursor.
 * Any element can change it with data attributes:
 *   data-cursor="View"   -> grows and shows the label
 *   data-cursor-hide     -> hides the cursor (e.g. over forms)
 */
export default function CustomCursor() {
  const canHover = useMediaQuery(HOVER_QUERY);
  const dot = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");

  useEffect(() => {
    if (!canHover) return;
    const el = dot.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.set(el, { xPercent: -50, yPercent: -50, scale: 0 });
      const x = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3.out" });
      const y = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3.out" });

      const move = (e: MouseEvent) => {
        x(e.clientX);
        y(e.clientY);
      };

      const over = (e: MouseEvent) => {
        const t = (e.target as HTMLElement | null)?.closest<HTMLElement>(
          "[data-cursor], [data-cursor-hide], a, button"
        );
        if (!t) {
          setLabel("");
          gsap.to(el, { scale: 0.35, duration: 0.4, ease: "power3.out" });
          return;
        }
        if (t.hasAttribute("data-cursor-hide")) {
          gsap.to(el, { scale: 0, duration: 0.3 });
          return;
        }
        const text = t.getAttribute("data-cursor");
        if (text) {
          setLabel(text);
          gsap.to(el, { scale: 1, duration: 0.5, ease: "power3.out" });
        } else {
          setLabel("");
          gsap.to(el, { scale: 0.7, duration: 0.4, ease: "power3.out" });
        }
      };

      const leave = () => gsap.to(el, { scale: 0, duration: 0.3 });
      const enter = () => gsap.to(el, { scale: 0.35, duration: 0.3 });

      window.addEventListener("mousemove", move, { passive: true });
      window.addEventListener("mouseover", over, { passive: true });
      document.documentElement.addEventListener("mouseleave", leave);
      document.documentElement.addEventListener("mouseenter", enter);

      return () => {
        window.removeEventListener("mousemove", move);
        window.removeEventListener("mouseover", over);
        document.documentElement.removeEventListener("mouseleave", leave);
        document.documentElement.removeEventListener("mouseenter", enter);
      };
    });

    return () => ctx.revert();
  }, [canHover]);

  if (!canHover) return null;

  return (
    <div
      ref={dot}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[90] flex h-[88px] w-[88px] items-center justify-center rounded-full bg-brown/90 text-[0.7rem] uppercase tracking-[0.18em] text-cream will-change-transform"
    >
      <span>{label}</span>
    </div>
  );
}
