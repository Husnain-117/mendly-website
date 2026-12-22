"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { CORE_SERVICES, PRIMARY_CTA } from "@/data/mendly";
import MagneticButton from "@/components/motion/MagneticButton";

const PANEL_SERVICES = [
  CORE_SERVICES[0], // 01 AI Prospect Research
  CORE_SERVICES[2], // 03 Lead Qualification
  CORE_SERVICES[3], // 04 Personalized Outreach Support
  CORE_SERVICES[6], // 07 Sales Workflow Design
];

const THREE_STEPS = [
  {
    num: "01",
    label: "Research & Scoring",
    title: "Analyse first, then qualify",
    desc: "Mendly turns public profiles, company updates, and buying signals into structured briefs and scorecard rankings before a word is written.",
    serviceIndices: [0, 1],
  },
  {
    num: "02",
    label: "Messaging & CRM",
    title: "Consultative drafts & connected pipeline",
    desc: "Focused batches pair problem-discovery conversation starters with organized CRM stages, reminders, and booking calendars.",
    serviceIndices: [2, 3],
  },
  {
    num: "03",
    label: "Human Review",
    title: "AI drafts. People stay in charge.",
    desc: "Your team verifies every research fact, approves the exact wording, and sends manually, protecting trust on LinkedIn and email.",
    serviceIndices: [2],
  },
];

export default function ServicesInteractivePanel() {
  const reduced = useReducedMotion();
  const [activeToggle, setActiveToggle] = useState(0);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const timer = setInterval(() => {
      setActiveToggle((prev) => {
        const next = (prev + 1) % PANEL_SERVICES.length;
        if (next <= 1) setActiveStep(0);
        else if (next === 2) setActiveStep(1);
        else setActiveStep(2);
        return next;
      });
    }, 3600);
    return () => clearInterval(timer);
  }, [reduced]);

  const handleToggleClick = (idx: number) => {
    setActiveToggle(idx);
    if (idx <= 1) setActiveStep(0);
    else if (idx === 2) setActiveStep(1);
    else setActiveStep(2);
  };

  const handleStepClick = (stepIdx: number) => {
    setActiveStep(stepIdx);
    setActiveToggle(THREE_STEPS[stepIdx].serviceIndices[0]);
  };

  const activeService = PANEL_SERVICES[activeToggle];

  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
      {/* Left: Mint frame -> White card with toggles + Dark Green live preview */}
      <div className="rounded-3xl border border-mendly-green/12 bg-mendly-mint p-4 sm:p-6">
        <div className="rounded-2xl border border-mendly-green/12 bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-3">
            <p className="font-serif text-lg font-bold text-mendly-green sm:text-xl">
              A System built around{" "}
              <em className="font-normal italic">your workflow</em>
            </p>
            <span className="inline-flex items-center gap-1 rounded-full border border-mendly-green/15 bg-hero-cream px-2.5 py-1 text-[11px] font-semibold text-mendly-green">
              <ShieldCheck className="h-3.5 w-3.5 text-mendly-gold" />
              Human-Reviewed
            </span>
          </div>

          {/* Toggle Rows */}
          <div className="space-y-2.5">
            {PANEL_SERVICES.map((srv, idx) => {
              const isOn = activeToggle === idx;
              return (
                <button
                  key={srv.slug}
                  type="button"
                  onClick={() => handleToggleClick(idx)}
                  className={`flex w-full items-center justify-between gap-4 rounded-xl border px-4 py-3 text-left transition-colors duration-200 ${
                    isOn
                      ? "border-mendly-gold/60 bg-hero-cream"
                      : "border-mendly-green/10 bg-white hover:border-mendly-green/25"
                  }`}
                >
                  <div>
                    <p className="text-xs font-bold tracking-wider text-mendly-green">
                      {srv.number} • {srv.title.toUpperCase()}
                    </p>
                    <p className="mt-0.5 line-clamp-1 text-xs text-mendly-muted">
                      {srv.shortDesc}
                    </p>
                  </div>

                  <span
                    aria-hidden="true"
                    className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full p-0.5 transition-colors duration-200 ${
                      isOn ? "bg-mendly-green" : "bg-mendly-green/20"
                    }`}
                  >
                    <motion.span
                      animate={{ x: isOn ? 20 : 0 }}
                      transition={{ type: "spring", stiffness: 360, damping: 26 }}
                      className={`h-5 w-5 rounded-full shadow-xs ${
                        isOn ? "bg-mendly-gold" : "bg-white"
                      }`}
                    />
                  </span>
                </button>
              );
            })}
          </div>

          {/* Dark Green Live Preview Box */}
          <motion.div
            key={activeService.slug}
            initial={reduced ? false : { opacity: 0.85, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="mt-4 rounded-xl bg-hero-pine p-4 text-hero-cream"
          >
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-bold uppercase tracking-wider text-mendly-gold">
                Active Service {activeService.number}
              </span>
              <Link
                href={`/services/${activeService.slug}`}
                className="inline-flex items-center gap-1 font-semibold text-hero-cream hover:text-mendly-gold"
              >
                Explore <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
            <p className="mt-1.5 font-serif text-base font-bold text-white">
              {activeService.title}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-hero-mint/85">
              {activeService.whatMendlyDoes}
            </p>
          </motion.div>
        </div>
      </div>

      {/* Right: 3 Interactive Steps with Filling Vertical Progress Line */}
      <div className="space-y-5">
        {THREE_STEPS.map((step, idx) => {
          const isActive = activeStep === idx;
          return (
            <button
              key={step.num}
              type="button"
              onClick={() => handleStepClick(idx)}
              className={`relative flex w-full gap-4 rounded-2xl p-4 text-left transition-opacity duration-200 ${
                isActive ? "opacity-100" : "opacity-50 hover:opacity-80"
              }`}
            >
              {/* Vertical Progress Line */}
              <div className="relative w-1 shrink-0 rounded-full bg-mendly-green/15">
                {isActive && (
                  <motion.div
                    key={`bar-${activeStep}-${activeToggle}`}
                    initial={reduced ? { scaleY: 1 } : { scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{ duration: reduced ? 0 : 3.5, ease: "linear" }}
                    className="h-full w-full origin-top rounded-full bg-mendly-gold"
                  />
                )}
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-mendly-gold">
                  {step.num} • {step.label}
                </p>
                <h3 className="mt-1 font-serif text-xl font-bold text-mendly-green sm:text-2xl">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-mendly-muted">
                  {step.desc}
                </p>
              </div>
            </button>
          );
        })}

        <div className="pt-2 pl-4">
          <MagneticButton href={PRIMARY_CTA.href} variant="green">
            {PRIMARY_CTA.label}
          </MagneticButton>
        </div>
      </div>
    </div>
  );
}