"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, ShieldCheck, Sparkles } from "lucide-react";
import { AUDIENCES, PRIMARY_CTA } from "@/data/mendly";
import MagneticButton from "@/components/motion/MagneticButton";

const ALL_TOOLS = [
  "Prospect Research Engine",
  "Outreach Assistant",
  "Qualification Scorecard",
  "Campaign Builder",
  "Sales Tracker",
  "Insight Reports",
  "CRM & Booking Workflows",
];

/* 1. 6 Teams Interactive Tabs (Auto-Advance + Staggered Bottleneck -> Fit -> Tool Chips) */
export function WhoItsForTabs() {
  const reduced = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduced || paused) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % AUDIENCES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [reduced, paused]);

  const active = AUDIENCES[activeIdx];

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Tab Pills */}
      <div className="flex flex-wrap gap-2">
        {AUDIENCES.map((a, idx) => {
          const isActive = idx === activeIdx;
          return (
            <button
              key={a.role}
              type="button"
              onClick={() => {
                setActiveIdx(idx);
                setPaused(true);
              }}
              className={`relative rounded-xl border px-4 py-2.5 text-xs font-semibold transition-colors sm:text-sm ${
                isActive
                  ? "border-hero-pine text-hero-cream"
                  : "border-mendly-green/15 bg-white text-mendly-green hover:border-mendly-gold"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="who-its-for-pill"
                  transition={{ type: "spring", stiffness: 320, damping: 28 }}
                  className="absolute inset-0 rounded-xl bg-hero-pine"
                />
              )}
              <span className="relative z-10">{a.role}</span>
            </button>
          );
        })}
      </div>

      {/* Animated Content Card */}
      <motion.div
        key={active.role}
        initial={reduced ? false : { opacity: 0.85, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="mt-8 grid gap-6 rounded-3xl border border-mendly-green/15 bg-white p-7 shadow-sm sm:p-10 lg:grid-cols-3"
      >
        {/* Step 1: Bottleneck */}
        <motion.div
          initial={reduced ? false : { opacity: 0.8, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: reduced ? 0 : 0.05 }}
        >
          <span className="text-xs font-bold uppercase tracking-widest text-mendly-gold">
            01 • {active.role} Bottleneck
          </span>
          <h3 className="mt-2 font-serif text-2xl font-bold text-mendly-green">
            {active.role}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-mendly-muted">
            {active.pain}
          </p>
        </motion.div>

        {/* Step 2: How Mendly Fits */}
        <motion.div
          initial={reduced ? false : { opacity: 0.8, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: reduced ? 0 : 0.16 }}
          className="rounded-2xl bg-mendly-mint p-6"
        >
          <span className="text-xs font-bold uppercase tracking-widest text-mendly-green">
            02 • How Mendly Fits
          </span>
          <p className="mt-3 text-sm leading-relaxed text-mendly-ink">
            {active.fit}
          </p>
        </motion.div>

        {/* Step 3: Supporting Tool Chips Popping In */}
        <motion.div
          initial={reduced ? false : { opacity: 0.8, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: reduced ? 0 : 0.26 }}
        >
          <span className="text-xs font-bold uppercase tracking-widest text-mendly-muted">
            03 • Supporting Tools
          </span>
          <div className="mt-3 flex flex-wrap gap-2">
            {active.tools.map((tool, i) => (
              <motion.span
                key={tool}
                initial={reduced ? false : { opacity: 0.7, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  duration: 0.28,
                  delay: reduced ? 0 : 0.3 + i * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="rounded-lg border border-mendly-green/15 bg-hero-cream px-3 py-1.5 text-xs font-semibold text-mendly-green shadow-2xs"
              >
                {tool}
              </motion.span>
            ))}
          </div>
          <div className="mt-6">
            <MagneticButton href={PRIMARY_CTA.href} variant="green">
              {PRIMARY_CTA.label}
            </MagneticButton>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

/* 2. Orbit Diagram of the Tools like Home */
export function ToolsOrbitDiagram() {
  const [selectedTool, setSelectedTool] = useState(0);
  const activeTool = ALL_TOOLS[selectedTool];

  const matchingRoles = AUDIENCES.filter((a) =>
    a.tools.some((t) =>
      t.toLowerCase().includes(activeTool.split(" ")[0].toLowerCase())
    )
  ).map((a) => a.role);

  return (
    <div className="grid items-center gap-12 lg:grid-cols-2">
      <div className="relative mx-auto flex h-88 w-full max-w-md items-center justify-center sm:h-104">
        <div
          aria-hidden="true"
          className="absolute h-72 w-72 rounded-full border border-dashed border-mendly-gold/55 sm:h-92 sm:w-92"
        />
        <div
          aria-hidden="true"
          className="animate-orbit absolute h-48 w-48 rounded-full border border-mendly-green/20 sm:h-60 sm:w-60"
        />

        <div className="relative z-10 flex h-28 w-28 flex-col items-center justify-center rounded-full bg-hero-pine text-center shadow-xl sm:h-32 sm:w-32">
          <span className="font-serif text-xl font-bold text-hero-cream">
            mendly<span className="text-mendly-gold">.</span>
          </span>
          <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-widest text-hero-mint/80">
            Toolkit
          </span>
        </div>

        {ALL_TOOLS.map((tool, idx) => {
          const angle = (idx / ALL_TOOLS.length) * Math.PI * 2 - Math.PI / 2;
          const r = 42;
          const left = `${50 + r * Math.cos(angle)}%`;
          const top = `${50 + r * Math.sin(angle)}%`;
          const isSelected = selectedTool === idx;

          return (
            <button
              key={tool}
              type="button"
              onClick={() => setSelectedTool(idx)}
              style={{ left, top }}
              className={`absolute z-20 -translate-x-1/2 -translate-y-1/2 rounded-xl border px-2.5 py-1.5 text-[11px] font-semibold transition-all duration-200 ${
                isSelected
                  ? "scale-105 border-mendly-gold bg-mendly-gold text-hero-pine shadow-md"
                  : "border-mendly-green/20 bg-white text-mendly-green hover:border-mendly-gold"
              }`}
            >
              {tool.split(" ")[0]}
            </button>
          );
        })}
      </div>

      <div className="rounded-3xl border border-mendly-green/15 bg-hero-cream p-7 sm:p-9">
        <span className="text-xs font-bold uppercase tracking-widest text-mendly-gold">
          Connected Tool 0{selectedTool + 1} of 0{ALL_TOOLS.length}
        </span>
        <h3 className="mt-2 font-serif text-2xl font-bold text-mendly-green sm:text-3xl">
          {activeTool}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-mendly-muted">
          Click any orbiting node to see which teams use it across daily
          research, drafting, and follow-up workflows.
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {(matchingRoles.length > 0 ? matchingRoles : ["All B2B Teams"]).map(
            (role) => (
              <span
                key={role}
                className="rounded-full bg-mendly-mint px-3 py-1 text-xs font-semibold text-mendly-green"
              >
                {role}
              </span>
            )
          )}
        </div>
      </div>
    </div>
  );
}

/* 3. Quality & Human Control Dark Green Band with Approval Animation */
export function HumanControlBand() {
  const reduced = useReducedMotion();
  const [step, setStep] = useState(0);
  const stages = ["Prospect Brief", "Fact Check", "Human Approved", "Manual Send"];

  useEffect(() => {
    if (reduced) return;
    const t = setInterval(() => setStep((p) => (p + 1) % stages.length), 1800);
    return () => clearInterval(t);
  }, [reduced, stages.length]);

  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-mendly-gold">
          Quality & Human Control
        </p>
        <h2 className="mt-2 font-serif text-3xl font-bold leading-tight text-white md:text-4xl">
          Why Quality & Human Control Matter on LinkedIn & Multi-Channel
        </h2>
        <p className="mt-4 leading-relaxed text-hero-mint/85">
          Senior decision-makers spot automated templates immediately. Mendly
          fits seamlessly into LinkedIn, email, and CRM workflows by keeping
          batches focused, verifying every prospect detail, and ensuring a human
          reviews each message before sending.
        </p>
      </div>

      <div className="rounded-2xl border border-hero-mint/20 bg-hero-forest/50 p-6">
        <div className="mb-4 flex items-center justify-between text-xs">
          <span className="font-bold uppercase tracking-wider text-mendly-gold">
            Live Approval Gate
          </span>
          <ShieldCheck className="h-5 w-5 text-mendly-gold" />
        </div>

        <div className="space-y-2.5">
          {stages.map((label, idx) => {
            const active = idx === step;
            const passed = idx < step;
            return (
              <motion.div
                key={label}
                animate={
                  reduced
                    ? undefined
                    : { x: active ? 4 : 0, opacity: active || passed ? 1 : 0.55 }
                }
                transition={{ duration: 0.25 }}
                className={`flex items-center justify-between rounded-xl border px-4 py-3 text-xs font-semibold ${
                  active
                    ? "border-mendly-gold bg-hero-pine text-white"
                    : "border-hero-mint/15 bg-hero-pine/55 text-hero-mint/85"
                }`}
              >
                <span className="flex items-center gap-2">
                  {active ? (
                    <Sparkles className="h-4 w-4 text-mendly-gold" />
                  ) : (
                    <CheckCircle2 className="h-4 w-4 text-mendly-gold" />
                  )}
                  {label}
                </span>
                <span className="text-[11px] text-mendly-gold">
                  {active ? "Active" : passed ? "Done" : "Queued"}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}