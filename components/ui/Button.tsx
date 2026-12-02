"use client";

import type { MouseEvent, ReactNode } from "react";
import { scrollToTarget } from "@/lib/lenis";
import { cn } from "@/lib/utils";
import Magnetic from "./Magnetic";

type Props = {
  href: string;
  children: ReactNode;
  /** light = cream pill (over images), dark = brown pill, outline = bordered */
  variant?: "light" | "dark" | "outline";
  className?: string;
  external?: boolean;
  magnetic?: boolean;
  onClick?: () => void;
};

const base =
  "group relative inline-flex min-h-[48px] items-center justify-center overflow-hidden rounded-full px-7 text-[0.78rem] font-medium uppercase tracking-[0.16em] transition-colors duration-500 ease-luxe";

const variants = {
  light: "bg-cream text-ink hover:text-ink",
  dark: "bg-brown text-cream hover:text-ink",
  outline: "border border-brown/40 text-brown hover:border-transparent hover:text-ink",
};

/**
 * Pill button with a gradient "fill sweep" on hover (the brand teal -> green).
 * Hash links smooth-scroll through Lenis.
 */
export default function Button({
  href,
  children,
  variant = "dark",
  className,
  external,
  magnetic = true,
  onClick,
}: Props) {
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.();
    if (href.startsWith("#")) {
      e.preventDefault();
      scrollToTarget(href);
    }
  };

  const el = (
    <a
      href={href}
      onClick={handle}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(base, variants[variant], className)}
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 translate-y-[101%] bg-gradient-to-r from-teal to-leaf transition-transform duration-500 ease-luxe group-hover:translate-y-0 group-focus-visible:translate-y-0"
      />
      <span className="relative z-10">{children}</span>
    </a>
  );

  return magnetic ? <Magnetic strength={0.25}>{el}</Magnetic> : el;
}
