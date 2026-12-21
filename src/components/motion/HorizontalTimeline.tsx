"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";

export interface TimelineStep {
  step: string;
  name: string;
  desc: string;
}

export default function HorizontalTimeline({
  steps,
}: {
  steps: TimelineStep[];
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    const line = lineRef.current;
    if (!container || !line) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        line,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top 80%",
            end: "bottom 60%",
            scrub: 0.6,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative">
      {/* Desktop horizontal animated progress track */}
      <div
        aria-hidden="true"
        className="relative mb-6 hidden h-1 w-full rounded-full bg-[#133428]/12 lg:block"
      >
        <div
          ref={lineRef}
          className="h-full w-full origin-left rounded-full bg-[#E0A93B]"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {steps.map((s, idx) => {
          const isActive = activeIdx === idx;
          return (
            <motion.button
              key={s.step}
              type="button"
              onClick={() => setActiveIdx(idx)}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className={`rounded-2xl border p-5 text-left transition-colors duration-200 ${
                isActive
                  ? "border-[#E0A93B] bg-[#133428] text-[#F8F5EE] shadow-[0_16px_32px_-14px_rgba(19,52,40,0.45)]"
                  : "border-[#133428]/15 bg-white text-[#133428] hover:border-[#E0A93B]/60"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold tracking-wider text-[#E0A93B]">
                  {s.step}
                </span>
                <span
                  className={`h-2 w-2 rounded-full ${
                    isActive ? "bg-[#E0A93B]" : "bg-[#133428]/20"
                  }`}
                />
              </div>
              <h3
                className={`mt-2 font-serif text-xl font-bold ${
                  isActive ? "text-[#F8F5EE]" : "text-[#133428]"
                }`}
              >
                {s.name}
              </h3>
              <p
                className={`mt-2 text-xs leading-relaxed ${
                  isActive ? "text-[#E5F0EB]/85" : "text-mendly-muted"
                }`}
              >
                {s.desc}
              </p>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}