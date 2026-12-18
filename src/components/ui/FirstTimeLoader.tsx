"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function FirstTimeLoader() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const alreadySeen = sessionStorage.getItem("mendly_intro_seen");
    if (alreadySeen) {
      const quickHide = setTimeout(() => setVisible(false), 0);
      return () => clearTimeout(quickHide);
    }

    sessionStorage.setItem("mendly_intro_seen", "1");
    const fadeTimer = setTimeout(() => setFading(true), 950);
    const hideTimer = setTimeout(() => setVisible(false), 1450);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-100 flex flex-col items-center justify-center bg-mendly-green transition-all duration-500 ease-out ${
        fading ? "pointer-events-none -translate-y-4 opacity-0" : "opacity-100"
      }`}
    >
      <div className="flex flex-col items-center gap-5 px-6 text-center">
        <div className="h-14 w-44 overflow-hidden rounded-2xl bg-mendly-cream shadow-2xl">
          <Image
            src="/logo.jpg"
            alt="Mendly"
            width={176}
            height={176}
            className="h-full w-full object-cover object-center"
            priority
          />
        </div>

        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-mendly-gold">
          Research-First Outbound AI
        </p>

        <div className="h-1 w-44 overflow-hidden rounded-full bg-white/15">
          <div className="h-full w-full origin-left animate-[marqueeScroll_1s_ease-out_forwards] rounded-full bg-mendly-gold" />
        </div>
      </div>
    </div>
  );
}