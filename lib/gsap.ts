"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Register GSAP plugins exactly once (safe under React strict mode and HMR).
 * Always import `gsap` and `ScrollTrigger` from this file.
 */
if (typeof window !== "undefined" && !gsap.core.globals().ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
}

export const EASE = "power3.out";
export const EASE_CSS = "cubic-bezier(0.22, 1, 0.36, 1)";

export { gsap, ScrollTrigger };
