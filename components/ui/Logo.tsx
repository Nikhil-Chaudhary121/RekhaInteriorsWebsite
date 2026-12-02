import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * TO USE THE REAL LOGO:
 * 1. Put the file in /public (e.g. /public/logo.svg).
 * 2. Set CUSTOM_LOGO below to "/logo.svg".
 * That's it. The placeholder mark + wordmark is replaced everywhere.
 */
const CUSTOM_LOGO: string | null = null;

type Props = {
  /** "mark" = icon only, "full" = mark + wordmark */
  variant?: "mark" | "full";
  /** Text colour for the wordmark. Defaults to currentColor. */
  className?: string;
  size?: number;
};

/** Faceted, low-poly mark with a teal -> green gradient (placeholder). */
export function LogoMark({ size = 32, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 42"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id="rk-g" x1="3" y1="2" x2="37" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#1FA6A0" />
          <stop offset="1" stopColor="#6DB33F" />
        </linearGradient>
      </defs>
      <g fill="url(#rk-g)">
        <polygon points="20,21 20,2 37,12" opacity="1" />
        <polygon points="20,21 37,12 37,30" opacity="0.72" />
        <polygon points="20,21 37,30 20,40" opacity="0.9" />
        <polygon points="20,21 20,40 3,30" opacity="0.55" />
        <polygon points="20,21 3,30 3,12" opacity="0.82" />
        <polygon points="20,21 3,12 20,2" opacity="0.62" />
      </g>
    </svg>
  );
}

export default function Logo({ variant = "full", className, size = 28 }: Props) {
  if (CUSTOM_LOGO) {
    return (
      <Image
        src={CUSTOM_LOGO}
        alt="REKHA Interiors"
        width={variant === "mark" ? size : size * 4.5}
        height={size}
        priority
        className={cn("h-auto", className)}
      />
    );
  }

  return (
    <span className={cn("inline-flex items-center gap-3", className)} aria-label="REKHA Interiors">
      <LogoMark size={size} />
      {variant === "full" && (
        <span className="display text-[1.05rem] font-medium leading-none tracking-[0.34em]">
          REKHA
        </span>
      )}
    </span>
  );
}
