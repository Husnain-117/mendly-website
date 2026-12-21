"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, RotateCw } from "lucide-react";
import { PROBLEMS } from "@/data/mendly";

export default function BottleneckFlipCards() {
  const reduced = useReducedMotion();
  const [flippedIdx, setFlippedIdx] = useState<number | null>(null);

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {PROBLEMS.map((item, idx) => {
        const isFlipped = flippedIdx === idx;

        return (
          <div
            key={item.problem}
            className="perspective-[1100px] min-h-68"
            onMouseEnter={() => !reduced && setFlippedIdx(idx)}
            onMouseLeave={() => !reduced && setFlippedIdx(null)}
          >
            <motion.div
              onClick={() => setFlippedIdx(isFlipped ? null : idx)}
              animate={reduced ? undefined : { rotateY: isFlipped ? 180 : 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformStyle: "preserve-3d" }}
              className="relative h-full min-h-68 w-full cursor-pointer rounded-2xl"
            >
              <div
                style={{ backfaceVisibility: "hidden" }}
                className={`flex h-full min-h-68 flex-col justify-between rounded-2xl border border-mendly-green/15 bg-white p-6 shadow-xs ${
                  reduced && isFlipped ? "hidden" : ""
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold tracking-wider text-mendly-gold">
                      BOTTLENECK 0{idx + 1}
                    </span>
                    <RotateCw className="h-3.5 w-3.5 text-mendly-muted" />
                  </div>
                  <h3 className="mt-3 font-serif text-xl font-bold text-mendly-green">
                    {item.problem}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-mendly-muted">
                    {item.cost}
                  </p>
                </div>
                <p className="mt-4 border-t border-mendly-green/10 pt-3 text-xs font-semibold text-mendly-green">
                  Hover or tap to see how Mendly fixes it →
                </p>
              </div>

              <div
                style={{
                  backfaceVisibility: "hidden",
                  transform: reduced ? undefined : "rotateY(180deg)",
                }}
                className={`absolute inset-0 flex h-full min-h-68 flex-col justify-between rounded-2xl border border-mendly-gold/40 bg-hero-pine p-6 text-hero-cream shadow-lg ${
                  reduced && !isFlipped ? "hidden" : ""
                }`}
              >
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-mendly-gold">
                    How Mendly Fixes It
                  </span>
                  <h3 className="mt-2 font-serif text-lg font-bold text-white">
                    {item.problem}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-hero-mint/90">
                    {item.solution}
                  </p>
                </div>

                <Link
                  href={item.ctaHref}
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex w-fit items-center gap-1.5 rounded-lg bg-mendly-gold px-4 py-2 text-xs font-bold text-hero-pine transition hover:opacity-95"
                >
                  {item.ctaLabel}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}