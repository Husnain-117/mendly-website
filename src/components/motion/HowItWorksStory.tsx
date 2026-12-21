"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  BarChart3,
  CheckCircle2,
  FileSearch,
  ListFilter,
  MessageSquareText,
  Send,
  Target,
} from "lucide-react";
import { HOW_IT_WORKS_STEPS, PRIMARY_CTA } from "@/data/mendly";
import MagneticButton from "@/components/motion/MagneticButton";

const STEP_ICONS = [
  Target,
  ListFilter,
  FileSearch,
  MessageSquareText,
  Send,
  BarChart3,
];

function StepVisual({ activeIdx }: { activeIdx: number }) {
  const reduced = useReducedMotion();
  const step = HOW_IT_WORKS_STEPS[activeIdx];
  const Icon = STEP_ICONS[activeIdx];

  return (
    <motion.div
      key={step.step}
      initial={reduced ? false : { opacity: 0.85, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="rounded-3xl border border-mendly-gold/25 bg-hero-pine p-7 text-hero-cream shadow-xl sm:p-9"
    >
      <div className="flex items-center justify-between">
        <span className="rounded-full bg-hero-forest px-3 py-1 text-xs font-bold uppercase tracking-wider text-mendly-gold">
          Step {step.step} of 06
        </span>
        <motion.span
          animate={reduced ? undefined : { scale: [0.95, 1.06, 0.95] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
          className="flex h-11 w-11 items-center justify-center rounded-xl bg-mendly-gold text-hero-pine"
        >
          <Icon className="h-5 w-5" />
        </motion.span>
      </div>

      <h3 className="mt-6 font-serif text-2xl font-bold text-white sm:text-3xl">
        {step.title}
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-hero-mint/85 sm:text-base">
        {step.desc}
      </p>

      <div className="mt-7 rounded-2xl border border-hero-mint/15 bg-hero-forest/45 p-5">
        <p className="text-[11px] font-bold uppercase tracking-widest text-mendly-gold">
          Active System • {step.tool}
        </p>

        {activeIdx === 0 && (
          <div className="mt-4 flex items-center gap-4">
            <div className="relative flex h-16 w-16 shrink-0 items-center justify-center">
              {[56, 38, 20].map((s, i) => (
                <motion.span
                  key={s}
                  style={{ width: s, height: s }}
                  animate={reduced ? undefined : { scale: [0.92, 1.08, 0.92] }}
                  transition={{ duration: 2.5, delay: i * 0.3, repeat: Infinity }}
                  className="absolute rounded-full border border-mendly-gold/55"
                />
              ))}
              <span className="h-2.5 w-2.5 rounded-full bg-mendly-gold" />
            </div>
            <div className="space-y-1 text-xs text-hero-mint/90">
              <p className="font-semibold text-white">Target Criteria Locked</p>
              <p>Business type • Buyer role • Operational bottleneck</p>
            </div>
          </div>
        )}

        {activeIdx === 1 && (
          <div className="mt-4 space-y-2">
            {["Batch A • Decision-Makers", "Batch B • Active Accounts", "Batch C • Priority Fit"].map(
              (row, i) => (
                <motion.div
                  key={row}
                  animate={reduced ? undefined : { x: [0, 4, 0] }}
                  transition={{ duration: 2.5, delay: i * 0.35, repeat: Infinity }}
                  className="flex items-center justify-between rounded-lg bg-hero-pine/70 px-3 py-2 text-xs"
                >
                  <span>{row}</span>
                  <span className="font-bold text-mendly-gold">Focused</span>
                </motion.div>
              )
            )}
          </div>
        )}

        {activeIdx === 2 && (
          <div className="mt-4 space-y-2.5">
            {["Public profile context", "Company details", "Recent activity & angle"].map(
              (line, i) => (
                <div key={line} className="flex items-center gap-2.5 text-xs">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-mendly-gold" />
                  <span className="flex-1">{line}</span>
                  <motion.span
                    animate={reduced ? undefined : { opacity: [0.4, 1, 0.4] }}
                    transition={{ duration: 2, delay: i * 0.4, repeat: Infinity }}
                    className="text-[11px] font-semibold text-mendly-gold"
                  >
                    Verified
                  </motion.span>
                </div>
              )
            )}
          </div>
        )}

        {activeIdx === 3 && (
          <div className="mt-4 space-y-2.5">
            {[1, 0.85, 0.68].map((w, i) => (
              <div key={i} className="h-2.5 w-full rounded-full bg-hero-pine/70">
                <motion.div
                  style={{ width: `${w * 100}%` }}
                  animate={reduced ? undefined : { scaleX: [0.25, 1, 0.25] }}
                  transition={{ duration: 3, delay: i * 0.3, repeat: Infinity }}
                  className="h-full origin-left rounded-full bg-mendly-gold"
                />
              </div>
            ))}
            <p className="pt-1 text-xs text-hero-mint/85">
              Problem-discovery opener • Human-approved
            </p>
          </div>
        )}

        {activeIdx === 4 && (
          <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
            {["Verified", "Sent Manually", "Follow-up Set"].map((lbl, i) => (
              <motion.div
                key={lbl}
                animate={reduced ? undefined : { y: [0, -3, 0] }}
                transition={{ duration: 2.4, delay: i * 0.35, repeat: Infinity }}
                className="rounded-xl bg-hero-pine/70 p-3 font-semibold text-white"
              >
                <span className="block text-[10px] text-mendly-gold">0{i + 1}</span>
                {lbl}
              </motion.div>
            ))}
          </div>
        )}

        {activeIdx === 5 && (
          <div className="mt-4 flex h-16 items-end gap-2">
            {[0.4, 0.6, 0.55, 0.8, 0.95].map((h, i) => (
              <motion.div
                key={i}
                style={{ height: `${h * 100}%` }}
                animate={reduced ? undefined : { scaleY: [0.45, 1, 0.45] }}
                transition={{ duration: 2.4, delay: i * 0.2, repeat: Infinity }}
                className={`w-full origin-bottom rounded-t-md ${
                  i === 4 ? "bg-mendly-gold" : "bg-hero-mint/70"
                }`}
              />
            ))}
          </div>
        )}
      </div>

      <div className="mt-7">
        <MagneticButton href={PRIMARY_CTA.href} variant="gold">
          {PRIMARY_CTA.label}
        </MagneticButton>
      </div>
    </motion.div>
  );
}

export default function HowItWorksStory() {
  const [activeIdx, setActiveIdx] = useState(0);
  const stepRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    stepRefs.current.forEach((el, idx) => {
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveIdx(idx);
        },
        { rootMargin: "-35% 0px -45% 0px", threshold: 0.1 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const progressPct = ((activeIdx + 1) / HOW_IT_WORKS_STEPS.length) * 100;

  return (
    <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
      <div className="relative pl-6">
        <div
          aria-hidden="true"
          className="absolute bottom-2 left-1.5 top-2 w-0.75 rounded-full bg-mendly-green/15"
        >
          <motion.div
            animate={{ height: `${progressPct}%` }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="w-full rounded-full bg-mendly-gold"
          />
        </div>

        <div className="space-y-4">
          {HOW_IT_WORKS_STEPS.map((s, idx) => {
            const isActive = activeIdx === idx;
            return (
              <button
                key={s.step}
                ref={(el) => {
                  stepRefs.current[idx] = el;
                }}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`w-full rounded-2xl border p-5 text-left transition-all duration-200 ${
                  isActive
                    ? "border-mendly-gold bg-white shadow-md"
                    : "border-mendly-green/12 bg-white/70 opacity-75 hover:opacity-100"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-serif text-lg font-bold text-mendly-gold">
                    {s.step}
                  </span>
                  <span className="rounded-md bg-mendly-mint px-2.5 py-0.5 text-[11px] font-semibold text-mendly-green">
                    {s.tool}
                  </span>
                </div>
                <h3 className="mt-1.5 font-serif text-xl font-bold text-mendly-green">
                  {s.title}
                </h3>
                <p className="mt-1.5 text-sm text-mendly-muted">{s.desc}</p>
              </button>
            );
          })}
        </div>
      </div>

      <div className="lg:sticky lg:top-24">
        <StepVisual activeIdx={activeIdx} />
      </div>
    </div>
  );
}