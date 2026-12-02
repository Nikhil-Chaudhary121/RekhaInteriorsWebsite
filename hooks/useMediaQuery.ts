"use client";

import { useEffect, useState } from "react";

/** Subscribe to a CSS media query. Returns false during SSR. */
export function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(query);
    const update = () => setMatches(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [query]);

  return matches;
}

/** Desktop with a real hover-capable pointer (mouse / trackpad). */
export const HOVER_QUERY = "(hover: hover) and (pointer: fine)";
