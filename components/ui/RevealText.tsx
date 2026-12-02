"use client";

import { useEffect, useRef, type ElementType } from "react";
import { gsap, EASE } from "@/lib/gsap";
import { useReady } from "@/lib/ready";
import { cn } from "@/lib/utils";

export type RevealLine = { text: string; accent?: boolean };

type Props = {
  /** Explicit lines (each is one masked row). Use this for headlines. */
  lines?: RevealLine[];
  /** Or a plain string, revealed word by word (good for paragraphs). */
  text?: string;
  as?: ElementType;
  className?: string;
  /** "scroll" starts when it enters the viewport, "ready" waits for the preloader. */
  trigger?: "scroll" | "ready";
  delay?: number;
  stagger?: number;
};

/**
 * Masked text reveal: each line (or word) slides up out of an overflow-hidden mask.
 * Animates transform only. Reduced-motion users get a simple fade.
 */
export default function RevealText({
  lines,
  text,
  as: Tag = "span",
  className,
  trigger = "scroll",
  delay = 0,
  stagger = 0.12,
}: Props) {
  const ref = useRef<HTMLElement>(null);
  const { ready } = useReady();

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    if (trigger === "ready" && !ready) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targets = root.querySelectorAll<HTMLElement>("[data-reveal]");

    const ctx = gsap.context(() => {
      if (reduce) {
        gsap.fromTo(
          targets,
          { y: 0, yPercent: 0, opacity: 0 },
          { opacity: 1, duration: 0.6, stagger: 0.04, delay }
        );
        return;
      }
      gsap.fromTo(
        targets,
        { y: 0, yPercent: 110 },
        {
          yPercent: 0,
          duration: 1.1,
          ease: EASE,
          stagger,
          delay,
          scrollTrigger:
            trigger === "scroll"
              ? { trigger: root, start: "top 88%", once: true }
              : undefined,
        }
      );
    }, root);

    return () => ctx.revert();
  }, [ready, trigger, delay, stagger]);

  const words = text ? text.split(" ") : [];

  return (
    <Tag ref={ref} className={cn("block", className)}>
      {/* Screen readers get the full text once; the animated lines are hidden from them. */}
      <span className="sr-only">{lines ? lines.map((l) => l.text).join(" ") : text}</span>
      {lines
        ? lines.map((line, i) => (
            <span key={i} className="mask-line" aria-hidden="true">
              <span
                data-reveal
                className={cn("reveal-inner inline-block will-change-transform", line.accent && "accent-serif")}
              >
                {line.text}
              </span>
            </span>
          ))
        : words.map((w, i) => (
            <span key={i} className="mask-line inline-block" aria-hidden="true">
              <span data-reveal className="reveal-inner inline-block will-change-transform">
                {w}
                {i < words.length - 1 ? " " : ""}
              </span>
            </span>
          ))}
    </Tag>
  );
}
