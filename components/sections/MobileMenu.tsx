"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { nav, site } from "@/data/site";
import { pad, whatsappUrl } from "@/lib/utils";
import Button from "@/components/ui/Button";

type Props = {
  open: boolean;
  onNavigate: (href: string) => void;
  onClose: () => void;
};

const ease = [0.22, 1, 0.36, 1] as const;

/** Full-screen mobile menu with staggered large links. Esc closes it. */
export default function MobileMenu({ open, onNavigate, onClose }: Props) {
  const firstLink = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const t = setTimeout(() => firstLink.current?.focus(), 400);
    return () => {
      window.removeEventListener("keydown", onKey);
      clearTimeout(t);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.8, ease }}
          className="fixed inset-0 z-40 flex h-[100dvh] flex-col bg-brown text-cream lg:hidden"
        >
          <div className="container-x flex flex-1 flex-col justify-between pb-8 pt-28">
            <ul className="flex flex-col">
              {nav.map((item, i) => (
                <li key={item.href} className="overflow-hidden border-b border-cream/15">
                  <motion.a
                    ref={i === 0 ? firstLink : undefined}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.href);
                    }}
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "110%" }}
                    transition={{ duration: 0.8, ease, delay: 0.15 + i * 0.07 }}
                    className="display flex min-h-[64px] items-baseline justify-between py-3 text-display-md"
                  >
                    {item.label}
                    <span className="eyebrow !text-cream/50">{pad(i + 1)}</span>
                  </motion.a>
                </li>
              ))}
            </ul>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease, delay: 0.6 }}
              className="flex flex-col gap-8"
            >
              <Button href="#quote" variant="light" magnetic={false} onClick={onClose} className="w-full">
                Get a Free Quote
              </Button>
              <div className="flex flex-wrap items-center justify-between gap-4 text-[0.75rem] uppercase tracking-[0.18em]">
                <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="py-3">
                  Instagram
                </a>
                <a
                  href={whatsappUrl(site.whatsapp, site.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3"
                >
                  WhatsApp
                </a>
                <a href={`mailto:${site.email}`} className="py-3">
                  Email
                </a>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
