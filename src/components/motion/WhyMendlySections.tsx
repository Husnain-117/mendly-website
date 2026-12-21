"use client";

import { motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, Search, ShieldCheck } from "lucide-react";
import { DIFFERENTIATORS, PRIMARY_CTA } from "@/data/mendly";
import StackedCards from "@/components/motion/StackedCards";
import MagneticButton from "@/components/motion/MagneticButton";

function PrincipleIllustration({ index }: { index: number }) {
  const reduced = useReducedMotion();

  if (index === 0) {
    return (
      <div className="flex h-28 items-center justify-between rounded-2xl border border-mendly-green/12 bg-hero-cream px-4">
        <div className="flex items-center gap-3">
          <motion.span
            animate={reduced ? undefined : { scale: [0.95, 1.08, 0.95] }}
            transition={{ duration: 2.5, repeat: Infinity }}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-white shadow-2xs"
          >
            <Search className="h-4 w-4 text-mendly-gold" />
          </motion.span>
          <div className="space-y-1.5">
            <div className="h-2 w-24 rounded-full bg-mendly-green/35" />
            <div className="h-1.5 w-16 rounded-full bg-mendly-green/20" />
          </div>
        </div>
        <span className="rounded-lg bg-hero-pine px-3 py-1 text-[10px] font-bold text-mendly-gold">
          Context First
        </span>
      </div>
    );
  }

  if (index === 1) {
    return (
      <div className="flex h-28 flex-col justify-center gap-2.5 rounded-2xl border border-mendly-green/12 bg-hero-cream px-4">
        <div className="flex items-center justify-between text-[11px] font-bold text-mendly-green">
          <span>AI Draft</span>
          <motion.span
            animate={reduced ? undefined : { scale: [0.95, 1.06, 0.95] }}
            transition={{ duration: 2.2, repeat: Infinity }}
            className="inline-flex items-center gap-1 rounded-full bg-mendly-mint px-2.5 py-0.5 text-[10px] text-mendly-green"
          >
            <ShieldCheck className="h-3 w-3 text-mendly-gold" />
            Human Approved
          </motion.span>
        </div>
        <div className="h-2 w-full rounded-full bg-mendly-green/12">
          <motion.div
            animate={reduced ? undefined : { scaleX: [0.3, 1, 0.3] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="h-full w-full origin-left rounded-full bg-mendly-gold"
          />
        </div>
      </div>
    );
  }

  if (index === 2) {
    return (
      <div className="flex h-28 items-center justify-between rounded-2xl border border-mendly-green/12 bg-hero-cream px-5">
        <div className="grid grid-cols-4 gap-2 opacity-35">
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i} className="h-2 w-2 rounded-full bg-mendly-muted" />
          ))}
        </div>
        <span className="text-xs font-bold text-mendly-muted">vs</span>
        <div className="flex items-center gap-2">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              animate={reduced ? undefined : { scale: [0.9, 1.2, 0.9] }}
              transition={{ duration: 2, delay: i * 0.3, repeat: Infinity }}
              className="h-3.5 w-3.5 rounded-full bg-mendly-gold shadow-sm"
            />
          ))}
        </div>
      </div>
    );
  }

  if (index === 3) {
    return (
      <div className="flex h-28 items-end justify-between gap-2.5 rounded-2xl border border-mendly-green/12 bg-hero-cream px-5 py-4">
        {[0.38, 0.58, 0.78, 0.96].map((h, i) => (
          <motion.div
            key={i}
            style={{ height: `${h * 100}%` }}
            animate={reduced ? undefined : { scaleY: [0.5, 1, 0.5] }}
            transition={{ duration: 2.6, delay: i * 0.25, repeat: Infinity }}
            className={`w-full origin-bottom rounded-t-md ${
              i === 3 ? "bg-mendly-gold" : "bg-mendly-green/75"
            }`}
          />
        ))}
      </div>
    );
  }

  return (
    <div className="flex h-28 flex-col justify-center gap-2 rounded-2xl border border-mendly-green/12 bg-hero-cream px-4">
      <motion.div
        animate={reduced ? undefined : { x: [-4, 0, -4] }}
        transition={{ duration: 2.8, repeat: Infinity }}
        className="w-4/5 rounded-lg bg-white px-3 py-1.5 text-[11px] font-medium text-mendly-green shadow-2xs"
      >
        “How are you handling outbound follow-ups?”
      </motion.div>
      <motion.div
        animate={reduced ? undefined : { x: [4, 0, 4] }}
        transition={{ duration: 2.8, delay: 0.6, repeat: Infinity }}
        className="ml-auto w-3/5 rounded-lg bg-hero-pine px-3 py-1.5 text-[11px] font-medium text-mendly-gold"
      >
        Real conversation started
      </motion.div>
    </div>
  );
}

export function WhyPrinciplesStack() {
  return (
    <StackedCards>
      {DIFFERENTIATORS.map((d, idx) => (
        <div
          key={d.title}
          className="grid items-center gap-6 lg:grid-cols-[1.05fr_1fr_auto] lg:gap-10"
        >
          <div>
            <span className="text-xs font-bold tracking-wider text-mendly-gold">
              PRINCIPLE 0{idx + 1}
            </span>
            <h3 className="mt-1.5 font-serif text-2xl font-bold text-mendly-green">
              {d.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-mendly-muted">
              {d.desc}
            </p>
          </div>

          <PrincipleIllustration index={idx} />

          <div className="self-center">
            <MagneticButton href={PRIMARY_CTA.href} variant="green">
              {PRIMARY_CTA.label}
            </MagneticButton>
          </div>
        </div>
      ))}
    </StackedCards>
  );
}

const SCATTERED_DOTS = [
  { left: "12%", top: "20%" },
  { left: "28%", top: "68%" },
  { left: "44%", top: "14%" },
  { left: "62%", top: "76%" },
  { left: "78%", top: "28%" },
  { left: "86%", top: "62%" },
  { left: "22%", top: "42%" },
  { left: "53%", top: "48%" },
  { left: "70%", top: "16%" },
  { left: "38%", top: "82%" },
];

export function SprayVsMendlySplit() {
  const reduced = useReducedMotion();

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Left: Spray-and-Pray (Messy Scattered Dots) */}
      <div className="flex flex-col justify-between rounded-3xl border border-mendly-green/15 bg-white p-7 shadow-sm sm:p-9">
        <div>
          <span className="inline-block rounded-full bg-mendly-mint px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-mendly-muted">
            Old Approach
          </span>
          <h3 className="mt-3 font-serif text-2xl font-bold text-mendly-green">
            Spray-and-Pray
          </h3>

          <div className="relative my-6 h-32 rounded-2xl border border-mendly-green/10 bg-hero-cream">
            {SCATTERED_DOTS.map((pos, i) => (
              <motion.span
                key={i}
                style={{ left: pos.left, top: pos.top }}
                animate={
                  reduced
                    ? undefined
                    : {
                        x: [0, i % 2 === 0 ? 8 : -8, 0],
                        y: [0, i % 3 === 0 ? -6 : 6, 0],
                        opacity: [0.35, 0.8, 0.35],
                      }
                }
                transition={{
                  duration: 2.6 + (i % 3) * 0.6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute h-2.5 w-2.5 rounded-full bg-mendly-muted/55"
              />
            ))}
          </div>

          <ul className="space-y-2.5 text-sm text-mendly-muted">
            <li>• Immediate pitch in message #1</li>
            <li>• Unverified titles and stale data</li>
            <li>• Fully automated blasts that get ignored</li>
            <li>• Short-term volume, zero repeatability</li>
          </ul>
        </div>
      </div>

      {/* Right: Mendly System (Organized Connected Dots) */}
      <div className="flex flex-col justify-between rounded-3xl border border-mendly-gold/40 bg-hero-pine p-7 text-hero-cream shadow-lg sm:p-9">
        <div>
          <span className="inline-block rounded-full bg-mendly-gold px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-hero-pine">
            Research-First
          </span>
          <h3 className="mt-3 font-serif text-2xl font-bold text-white">
            Mendly System
          </h3>

          <div className="relative my-6 flex h-32 items-center justify-between rounded-2xl border border-hero-mint/15 bg-hero-forest/45 px-6">
            {["ICP", "Brief", "Review", "Track"].map((node, i) => (
              <div key={node} className="flex items-center gap-2 sm:gap-3">
                <div className="flex flex-col items-center gap-1.5">
                  <motion.span
                    animate={reduced ? undefined : { scale: [0.95, 1.15, 0.95] }}
                    transition={{ duration: 2.2, delay: i * 0.35, repeat: Infinity }}
                    className="h-4 w-4 rounded-full bg-mendly-gold shadow-[0_0_12px_rgba(224,169,59,0.55)]"
                  />
                  <span className="text-[10px] font-bold uppercase tracking-wider text-hero-mint">
                    {node}
                  </span>
                </div>
                {i < 3 && (
                  <motion.div
                    animate={reduced ? undefined : { scaleX: [0.4, 1, 0.4] }}
                    transition={{ duration: 2.2, delay: i * 0.35, repeat: Infinity }}
                    className="mb-4 h-0.5 w-6 origin-left rounded-full bg-mendly-gold sm:w-12"
                  />
                )}
              </div>
            ))}
          </div>

          <ul className="space-y-2.5 text-sm text-hero-mint/90">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-mendly-gold" />
              Consultative problem-discovery opener
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-mendly-gold" />
              Live profile & company context brief
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-mendly-gold" />
              Human review & manual sending control
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-mendly-gold" />
              Batch learning via Sales Tracker & Insights
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}