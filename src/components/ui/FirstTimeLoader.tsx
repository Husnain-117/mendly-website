"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function FirstTimeLoader() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);
  const [progress, setProgress] = useState(12);

  useEffect(() => {
    const alreadySeen = sessionStorage.getItem("mendly_intro_seen");
    if (alreadySeen) {
      const quickHide = setTimeout(() => setVisible(false), 0);
      return () => clearTimeout(quickHide);
    }

    sessionStorage.setItem("mendly_intro_seen", "1");

    const startProgress = setTimeout(() => setProgress(100), 60);
    const fadeTimer = setTimeout(() => setFading(true), 1050);
    const hideTimer = setTimeout(() => setVisible(false), 1550);

    return () => {
      clearTimeout(startProgress);
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-100 flex flex-col items-center justify-center bg-hero-pine transition-all duration-500 ease-out ${
        fading ? "pointer-events-none -translate-y-3 opacity-0" : "opacity-100"
      }`}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(31,77,58,0.65),transparent_65%)]" />

      <div className="relative flex flex-col items-center gap-5 px-6 text-center">
        <div className="flex items-center justify-center rounded-2xl border border-hero-marigold/25 bg-hero-cream px-6 py-3.5 shadow-[0_20px_50px_rgba(0,0,0,0.35)]">
          <Image
            src="/images/mendly-logo-transparent.png"
            alt="Mendly"
            width={742}
            height={195}
            className="h-8 w-auto sm:h-9"
            priority
          />
        </div>

        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-hero-marigold">
          Research-First Outbound AI
        </p>

        <div className="h-1 w-48 overflow-hidden rounded-full bg-white/15">
          <div
            style={{ width: `${progress}%` }}
            className="h-full rounded-full bg-hero-marigold transition-all duration-900 ease-out"
          />
        </div>
      </div>
    </div>
  );
}