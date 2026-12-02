"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { site } from "@/data/site";
import { whatsappUrl } from "@/lib/utils";
import { scrollToTarget } from "@/lib/lenis";
import { useReady } from "@/lib/ready";

/**
 * Sticky bottom bar on phones: "Get Free Quote" + WhatsApp.
 * Appears after the hero and hides while the quote form is on screen.
 */
export default function MobileBar() {
  const { ready } = useReady();
  const [pastHero, setPastHero] = useState(false);
  const [quoteVisible, setQuoteVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const el = document.getElementById("quote");
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setQuoteVisible(entry.isIntersecting), {
      threshold: 0.15,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const show = ready && pastHero && !quoteVisible;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: "110%" }}
          animate={{ y: 0 }}
          exit={{ y: "110%" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-line bg-cream/90 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-xl md:hidden"
        >
          <a
            href="#quote"
            onClick={(e) => {
              e.preventDefault();
              scrollToTarget("#quote");
            }}
            className="flex min-h-[52px] flex-1 items-center justify-center rounded-full bg-brown text-[0.75rem] font-medium uppercase tracking-[0.16em] text-cream"
          >
            Get Free Quote
          </a>
          <a
            href={whatsappUrl(site.whatsapp, site.whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="flex min-h-[52px] items-center justify-center rounded-full border border-brown/40 px-6 text-[0.75rem] font-medium uppercase tracking-[0.16em] text-brown"
          >
            WhatsApp
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
