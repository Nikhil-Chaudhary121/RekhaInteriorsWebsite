"use client";

import type { ReactNode } from "react";
import { ReadyProvider } from "@/lib/ready";
import SmoothScroll from "@/components/ui/SmoothScroll";
import Preloader from "@/components/ui/Preloader";
import CustomCursor from "@/components/ui/CustomCursor";
import Navbar from "@/components/sections/Navbar";
import MobileBar from "@/components/sections/MobileBar";

/** Client-side shell: preloader, smooth scroll, cursor, navbar and the mobile CTA bar. */
export default function Providers({ children }: { children: ReactNode }) {
  return (
    <ReadyProvider>
      <SmoothScroll />
      <Preloader />
      <CustomCursor />
      <Navbar />
      <MobileBar />
      {children}
    </ReadyProvider>
  );
}
