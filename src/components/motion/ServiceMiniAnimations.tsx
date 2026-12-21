"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Calendar, Check, MessageSquare, Search } from "lucide-react";

export default function ServiceMiniAnimation({ index }: { index: number }) {
  const reduced = useReducedMotion();

  // 01: Profile card with a scanning magnifier
  if (index === 0) {
    return (
      <div className="relative flex h-24 items-center justify-between rounded-xl border border-mendly-green/12 bg-hero-cream p-3">
        <div className="flex items-center gap-2.5">
          <div className="h-8 w-8 rounded-full bg-mendly-green/15" />
          <div className="space-y-1.5">
            <div className="h-2 w-20 rounded-full bg-mendly-green/35" />
            <div className="h-1.5 w-14 rounded-full bg-mendly-green/20" />
            <div className="h-1.5 w-24 rounded-full bg-mendly-gold/55" />
          </div>
        </div>
        <motion.div
          animate={reduced ? undefined : { x: [-16, 4, -8, -16], y: [-6, 8, 2, -6] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-mendly-gold bg-white shadow-sm"
        >
          <Search className="h-3.5 w-3.5 text-mendly-gold" />
        </motion.div>
      </div>
    );
  }

  // 02: Target profile with traits appearing
  if (index === 1) {
    const traits = ["Decision-Maker", "Target Sector", "Active Context", "ICP Match"];
    return (
      <div className="flex h-24 flex-col justify-between rounded-xl border border-mendly-green/12 bg-hero-cream p-3">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-mendly-gold" />
          <span className="text-[10px] font-bold uppercase tracking-wider text-mendly-green">
            Target Profile
          </span>
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          {traits.map((t, i) => (
            <motion.span
              key={t}
              animate={
                reduced ? undefined : { opacity: [0.45, 1, 0.45], scale: [0.97, 1, 0.97] }
              }
              transition={{ duration: 2.8, delay: i * 0.4, repeat: Infinity, ease: "easeInOut" }}
              className="rounded-md bg-white px-2 py-1 text-center text-[10px] font-semibold text-mendly-green shadow-2xs"
            >
              {t}
            </motion.span>
          ))}
        </div>
      </div>
    );
  }

  // 03: Checklist ticking with score bars
  if (index === 2) {
    return (
      <div className="flex h-24 flex-col justify-center gap-2 rounded-xl border border-mendly-green/12 bg-hero-cream p-3">
        {[0.88, 0.72, 0.95].map((w, i) => (
          <div key={i} className="flex items-center gap-2">
            <motion.span
              animate={reduced ? undefined : { scale: [0.85, 1.08, 0.85], opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 2.4, delay: i * 0.35, repeat: Infinity }}
              className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-mendly-green text-white"
            >
              <Check className="h-2.5 w-2.5 text-mendly-gold" />
            </motion.span>
            <div className="h-2 flex-1 rounded-full bg-mendly-green/12">
              <motion.div
                style={{ width: `${w * 100}%` }}
                animate={reduced ? undefined : { scaleX: [0.35, 1, 0.35] }}
                transition={{ duration: 3, delay: i * 0.3, repeat: Infinity, ease: "easeInOut" }}
                className="h-full origin-left rounded-full bg-mendly-gold"
              />
            </div>
          </div>
        ))}
      </div>
    );
  }

  // 04: Message draft typing itself
  if (index === 3) {
    return (
      <div className="flex h-24 flex-col justify-between rounded-xl border border-mendly-green/12 bg-hero-cream p-3">
        <div className="flex items-center justify-between text-[10px] font-bold text-mendly-green">
          <span>Opening Draft</span>
          <span className="text-mendly-gold">Reviewed</span>
        </div>
        <div className="space-y-2">
          {[1, 0.85, 0.65].map((w, i) => (
            <div key={i} className="h-2 w-full rounded-full bg-mendly-green/10">
              <motion.div
                style={{ width: `${w * 100}%` }}
                animate={reduced ? undefined : { scaleX: [0.15, 1, 0.15] }}
                transition={{ duration: 3.2, delay: i * 0.35, repeat: Infinity, ease: "easeInOut" }}
                className="h-full origin-left rounded-full bg-mendly-green/65"
              />
            </div>
          ))}
        </div>
      </div>
    );
  }

  // 05: Question and reply chat bubbles
  if (index === 4) {
    return (
      <div className="flex h-24 flex-col justify-center gap-2 rounded-xl border border-mendly-green/12 bg-hero-cream p-3">
        <motion.div
          animate={reduced ? undefined : { x: [-4, 0, -4], opacity: [0.8, 1, 0.8] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="flex w-4/5 items-center gap-1.5 rounded-lg bg-white px-2.5 py-1.5 text-[10px] font-medium text-mendly-green shadow-2xs"
        >
          <MessageSquare className="h-3 w-3 shrink-0 text-mendly-gold" />
          <span>Where does follow-up stall?</span>
        </motion.div>
        <motion.div
          animate={reduced ? undefined : { x: [4, 0, 4], opacity: [0.8, 1, 0.8] }}
          transition={{ duration: 3, delay: 0.7, repeat: Infinity, ease: "easeInOut" }}
          className="ml-auto w-3/4 rounded-lg bg-mendly-green px-2.5 py-1.5 text-[10px] font-medium text-hero-cream"
        >
          Manual research takes hours.
        </motion.div>
      </div>
    );
  }

  // 06: Calendar slots filling
  if (index === 5) {
    return (
      <div className="flex h-24 flex-col justify-between rounded-xl border border-mendly-green/12 bg-hero-cream p-3">
        <div className="flex items-center gap-1.5 text-[10px] font-bold text-mendly-green">
          <Calendar className="h-3 w-3 text-mendly-gold" />
          <span>Batch Schedule</span>
        </div>
        <div className="grid grid-cols-4 gap-1.5">
          {Array.from({ length: 8 }).map((_, i) => (
            <motion.div
              key={i}
              animate={reduced ? undefined : { opacity: [0.3, 1, 0.3], scale: [0.92, 1, 0.92] }}
              transition={{ duration: 2.6, delay: i * 0.2, repeat: Infinity }}
              className={`h-4 rounded ${i % 3 === 0 ? "bg-mendly-gold" : "bg-mendly-green/75"}`}
            />
          ))}
        </div>
      </div>
    );
  }

  // 07: Workflow nodes connecting
  if (index === 6) {
    return (
      <div className="flex h-24 items-center justify-between gap-2 rounded-xl border border-mendly-green/12 bg-hero-cream px-3.5">
        {["Leads", "CRM", "Booked"].map((label, i) => (
          <div key={label} className="flex items-center gap-2">
            <motion.div
              animate={reduced ? undefined : { scale: [0.94, 1.06, 0.94] }}
              transition={{ duration: 2.4, delay: i * 0.4, repeat: Infinity }}
              className="rounded-lg border border-mendly-green/20 bg-white px-2.5 py-1.5 text-[10px] font-bold text-mendly-green shadow-2xs"
            >
              {label}
            </motion.div>
            {i < 2 && (
              <motion.div
                animate={reduced ? undefined : { scaleX: [0.3, 1, 0.3] }}
                transition={{ duration: 2, delay: i * 0.4, repeat: Infinity }}
                className="h-0.5 w-4 origin-left rounded-full bg-mendly-gold"
              />
            )}
          </div>
        ))}
      </div>
    );
  }

  // 08: Bar chart growing with a gold trend line
  return (
    <div className="relative flex h-24 items-end justify-between gap-2 rounded-xl border border-mendly-green/12 bg-hero-cream px-4 pb-3 pt-4">
      {[0.4, 0.65, 0.5, 0.8, 0.95].map((h, i) => (
        <motion.div
          key={i}
          style={{ height: `${h * 100}%` }}
          animate={reduced ? undefined : { scaleY: [0.45, 1, 0.45] }}
          transition={{ duration: 2.8, delay: i * 0.25, repeat: Infinity, ease: "easeInOut" }}
          className={`w-full origin-bottom rounded-t-md ${
            i === 4 ? "bg-mendly-gold" : "bg-mendly-green/75"
          }`}
        />
      ))}
      <motion.div
        animate={reduced ? undefined : { scaleX: [0.2, 1, 0.2], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute left-4 right-4 top-5 h-0.5 origin-left -rotate-12 rounded-full bg-mendly-gold"
      />
    </div>
  );
}