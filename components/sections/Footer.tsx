"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { footerLinks, site } from "@/data/site";
import { scrollToTarget } from "@/lib/lenis";
import { whatsappUrl } from "@/lib/utils";
import Logo from "@/components/ui/Logo";
import FadeUp from "@/components/ui/FadeUp";

/**
 * Footer with a huge REKHA wordmark that rises into place (parallax reveal)
 * as the footer scrolls into view, plus a back-to-top control.
 */
export default function Footer() {
  const root = useRef<HTMLElement>(null);
  const word = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    const w = word.current;
    if (!el || !w) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        w,
        { yPercent: 45 },
        {
          yPercent: 0,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom bottom", scrub: true },
        }
      );
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <footer ref={root} className="relative overflow-hidden bg-ink pb-24 pt-20 text-cream md:pb-0 md:pt-28">
      <div className="container-x">
        <FadeUp stagger={0.1} className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-x-8">
          <div className="md:col-span-4">
            <Logo size={30} />
            <p className="mt-6 max-w-[320px] text-cream/65">
              {site.tagline}. {site.positioning}.
            </p>
          </div>

          <nav aria-label="Footer" className="md:col-span-3 md:col-start-6">
            <p className="eyebrow mb-5 !text-cream/50">Explore</p>
            <ul className="flex flex-col gap-1">
              {footerLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToTarget(l.href);
                    }}
                    className="link-draw inline-block py-2 text-[0.95rem]"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <p className="eyebrow mb-5 !text-cream/50">Contact</p>
            <address className="flex flex-col gap-1 not-italic">
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="link-draw self-start py-2 text-[0.95rem]">
                {site.phone}
              </a>
              <a href={`mailto:${site.email}`} className="link-draw self-start py-2 text-[0.95rem]">
                {site.email}
              </a>
              <span className="py-2 text-[0.95rem] text-cream/65">{site.address}</span>
            </address>
            <div className="mt-6 flex gap-6 text-[0.75rem] uppercase tracking-[0.18em]">
              <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="link-draw py-2">
                Instagram
              </a>
              <a
                href={whatsappUrl(site.whatsapp, site.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="link-draw py-2"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </FadeUp>

        <div className="mt-16 flex items-center justify-between border-t border-cream/15 pt-6 text-[0.75rem] text-cream/50">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <button
            type="button"
            onClick={() => scrollToTarget(0)}
            className="group inline-flex min-h-[48px] items-center gap-3 uppercase tracking-[0.18em] text-cream/80 transition-colors hover:text-cream"
          >
            Back to top
            <span
              aria-hidden="true"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/30 transition-transform duration-500 ease-luxe group-hover:-translate-y-1"
            >
              ↑
            </span>
          </button>
        </div>
      </div>

      {/* Huge wordmark */}
      <div className="overflow-hidden" aria-hidden="true">
        <div
          ref={word}
          className="display select-none whitespace-nowrap text-center text-[clamp(5rem,27vw,30rem)] leading-[0.78] tracking-[-0.04em] text-cream will-change-transform"
        >
          REKHA
        </div>
      </div>
    </footer>
  );
}
