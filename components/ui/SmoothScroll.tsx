"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { setLenis } from "@/lib/lenis";
import { useReady } from "@/lib/ready";

/**
 * Lenis smooth scroll, driven by GSAP's ticker so ScrollTrigger stays in sync.
 * Scroll is locked until the preloader finishes. Disabled for reduced-motion users.
 */
export default function SmoothScroll() {
  const { ready } = useReady();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      // Keep native momentum on touch devices; it feels better and avoids jank.
      syncTouch: false,
    });
    setLenis(lenis);
    lenis.stop(); // locked until the preloader is done (see effect below)

    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  useEffect(() => {
    // Lenis may not exist (reduced motion) - then the page just scrolls natively.
    import("@/lib/lenis").then(({ getLenis }) => {
      const lenis = getLenis();
      if (!lenis) return;
      if (ready) {
        lenis.start();
        ScrollTrigger.refresh();
      } else {
        lenis.stop();
      }
    });
  }, [ready]);

  // Refresh trigger positions after all images/fonts have loaded.
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    return () => window.removeEventListener("load", refresh);
  }, []);

  return null;
}
