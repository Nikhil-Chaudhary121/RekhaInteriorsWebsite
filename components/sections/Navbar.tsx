"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { nav, site } from "@/data/site";
import { useScrollDirection } from "@/hooks/useScrollDirection";
import { useReady } from "@/lib/ready";
import { getLenis, scrollToTarget } from "@/lib/lenis";
import { cn } from "@/lib/utils";
import Logo from "@/components/ui/Logo";
import MobileMenu from "./MobileMenu";

/**
 * Transparent over the hero -> blurred cream on scroll.
 * Hides when scrolling down, returns when scrolling up.
 */
export default function Navbar() {
  const { hidden, scrolled } = useScrollDirection(40);
  const { ready } = useReady();
  const [open, setOpen] = useState(false);

  // Lock scroll while the mobile menu is open.
  useEffect(() => {
    const lenis = getLenis();
    document.body.style.overflow = open ? "hidden" : "";
    if (open) lenis?.stop();
    else if (ready) lenis?.start();
    return () => {
      document.body.style.overflow = "";
    };
  }, [open, ready]);

  const light = !scrolled || open; // cream text over the hero image / dark menu

  const go = (href: string) => {
    setOpen(false);
    // wait one frame so scroll is unlocked before Lenis moves
    setTimeout(() => scrollToTarget(href), 60);
  };

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: hidden && !open ? "-100%" : 0, opacity: ready ? 1 : 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter,color,box-shadow] duration-500",
          scrolled && !open
            ? "bg-cream/80 text-brown shadow-[0_1px_0_var(--color-line)] backdrop-blur-xl"
            : "bg-transparent",
          light ? "text-cream" : "text-brown"
        )}
      >
        <nav
          aria-label="Primary"
          className="container-x flex h-[72px] items-center justify-between md:h-[84px]"
        >
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              go("#top");
            }}
            aria-label={`${site.name} home`}
          >
            <Logo size={26} />
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center gap-10 lg:flex">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    go(item.href);
                  }}
                  className="link-draw text-[0.75rem] uppercase tracking-[0.18em]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href="#quote"
              onClick={(e) => {
                e.preventDefault();
                go("#quote");
              }}
              className="hidden text-[0.75rem] uppercase tracking-[0.18em] underline decoration-current underline-offset-[6px] transition-[text-decoration-color] duration-300 hover:decoration-teal md:inline-block"
            >
              Get a Free Quote
            </a>

            {/* Mobile menu toggle (48px tap target) */}
            <button
              type="button"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
              className="relative -mr-3 flex h-12 w-12 items-center justify-center lg:hidden"
            >
              <span
                className={cn(
                  "absolute h-px w-6 bg-current transition-transform duration-500 ease-luxe",
                  open ? "rotate-45" : "-translate-y-[4px]"
                )}
              />
              <span
                className={cn(
                  "absolute h-px w-6 bg-current transition-transform duration-500 ease-luxe",
                  open ? "-rotate-45" : "translate-y-[4px]"
                )}
              />
            </button>
          </div>
        </nav>
      </motion.header>

      <MobileMenu open={open} onNavigate={go} onClose={() => setOpen(false)} />
    </>
  );
}
