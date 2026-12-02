"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { ScrollTrigger } from "@/lib/gsap";

/**
 * Page transition. `template.tsx` re-mounts on every route change, so any page
 * you add later (e.g. /projects) fades in automatically.
 *
 * Note: transforms on an ancestor break position:fixed / pinned children, so we
 * animate opacity only. Framer also clears the transform at rest.
 */
export default function Template({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      onAnimationComplete={() => ScrollTrigger.refresh()}
    >
      {children}
    </motion.div>
  );
}
