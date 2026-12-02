"use client";

import { scrollToTarget } from "@/lib/lenis";

/** "Learn more" link inside the dark quote card (client component: smooth-scrolls via Lenis). */
export default function AboutQuoteLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      onClick={(e) => {
        e.preventDefault();
        scrollToTarget(href);
      }}
      className="link-draw mt-10 self-start text-[0.75rem] uppercase tracking-[0.18em]"
    >
      {label} <span aria-hidden="true">→</span>
    </a>
  );
}
