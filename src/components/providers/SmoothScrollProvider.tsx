"use client";

import { useEffect, useState } from "react";
import Lenis from "lenis";

/** Set to false to disable Lenis smooth scrolling globally. */
export const ENABLE_SMOOTH_SCROLL = true;

const LENIS_OPTIONS = {
  lerp: 0.1,
  smoothWheel: true,
  syncTouch: false, // Keep native touch scrolling on phones & tablets
} as const;

export default function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPref = () => setReducedMotion(mq.matches);
    const raf = requestAnimationFrame(syncPref);
    mq.addEventListener("change", syncPref);
    return () => {
      cancelAnimationFrame(raf);
      mq.removeEventListener("change", syncPref);
    };
  }, []);

  useEffect(() => {
    if (!ENABLE_SMOOTH_SCROLL || reducedMotion) return;

    const lenis = new Lenis(LENIS_OPTIONS);
    let rafId = 0;

    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [reducedMotion]);

  return <>{children}</>;
}
