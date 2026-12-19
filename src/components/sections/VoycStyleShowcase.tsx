"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Sparkles,
  UserCheck,
  Target,
  BarChart3,
  Layers,
  Send,
  CheckCircle2,
} from "lucide-react";
import { PRIMARY_CTA, DIFFERENTIATORS } from "@/data/mendly";

/* 1. Continuous Auto-Scrolling Marquee (Below Hero) */
export function MarqueeStrip() {
  const items = [
    "Founders",
    "Sales Leaders",
    "BD Teams",
    "Agencies",
    "Consultants",
    "Service Providers",
    "Saudi Arabia",
    "UAE",
    "Middle East (GCC)",
    "United Kingdom",
  ];

  return (
    <div className="overflow-hidden border-b border-mendly-green/10 bg-white py-4">
      <div className="animate-marquee items-center gap-10">
        {[...items, ...items].map((label, idx) => (
          <div key={`${label}-${idx}`} className="flex items-center gap-3 px-4">
            <span className="h-2 w-2 rounded-full bg-mendly-gold" />
            <span className="whitespace-nowrap text-sm font-semibold tracking-wide text-mendly-green/80">
              {label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* 2. Upgraded Clean & Interactive Split-Scroll Workflow */
const SPLIT_STEPS = [
  {
    tag: "01 • RESEARCH",
    title: "Analyse first, then personalise",
    desc: "Mendly turns public profiles, company details, and recent activity into a verified research brief before anyone writes a word.",
    previewLabel: "Live Research Brief",
    previewValue: "Operations Director • Riyadh • Expanding multi-branch intake & manual CRM follow-up",
    previewBadge: "Verified Public Context",
  },
  {
    tag: "02 • QUALIFY",
    title: "Spot the right buyer, skip the noise",
    desc: "Score relevance, decision-making authority, business fit, and activity level so your team never wastes time on poor-fit contacts.",
    previewLabel: "Qualification Scorecard",
    previewValue: "ICP Fit: 92 / 100 • Decision-Maker Authority: High • Active Growth Signals",
    previewBadge: "Priority Batch A",
  },
  {
    tag: "03 • HUMAN REVIEW",
    title: "AI drafts. People stay in charge.",
    desc: "Every outreach opener and follow-up is reviewed and approved by a human—protecting your reputation across LinkedIn and email.",
    previewLabel: "Human Approval Checkpoint",
    previewValue: "“Noticed your Riyadh expansion—how are you handling after-hours inquiries?”",
    previewBadge: "Approved to Send",
  },
];

const TOGGLE_ROWS = [
  { name: "PROSPECT RESEARCH ENGINE", sub: "Verified profile, company & activity brief." },
  { name: "QUALIFICATION SCORECARD", sub: "Score authority, fit & likely need automatically." },
  { name: "HUMAN APPROVAL CHECKPOINT", sub: "Fact-check and approve wording before sending." },
  { name: "SALES TRACKER & FOLLOW-UP", sub: "Record replies and schedule next-step tasks." },
];

export function StickyWorkflowSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SPLIT_STEPS.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [paused]);

  const currentStep = SPLIT_STEPS[activeIndex];

  return (
    <section
      className="py-20"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-widest text-mendly-gold">
            Research-First Outbound OS
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold md:text-5xl">
            Catch the bottlenecks costing you pipeline.
          </h2>
        </div>

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-12">
          {/* Left Interactive Console Card */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-mendly-green/15 bg-mendly-mint/60 p-5 shadow-sm md:p-7">
              <div className="rounded-2xl border border-mendly-green/10 bg-white p-6 shadow-md">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-serif text-2xl font-bold text-mendly-green">
                    A System built around <em>your workflow</em>
                  </h3>
                  <span className="rounded-full bg-mendly-mint px-3 py-1 text-xs font-semibold text-mendly-green">
                    Human-Reviewed
                  </span>
                </div>

                <div className="mt-5 space-y-2.5">
                  {TOGGLE_ROWS.map((row, idx) => {
                    const isOn = idx <= activeIndex + 1;
                    return (
                      <button
                        key={row.name}
                        type="button"
                        onClick={() => setActiveIndex(Math.min(idx, SPLIT_STEPS.length - 1))}
                        className={`flex w-full items-center justify-between rounded-xl border p-3.5 text-left transition-all duration-300 ${
                          isOn
                            ? "border-mendly-green/25 bg-mendly-cream shadow-xs"
                            : "border-mendly-green/10 bg-white opacity-65 hover:opacity-90"
                        }`}
                      >
                        <div>
                          <p className="text-xs font-bold tracking-wider text-mendly-green">
                            • {row.name}
                          </p>
                          <p className="mt-0.5 text-xs text-mendly-muted">
                            {row.sub}
                          </p>
                        </div>
                        <div
                          className={`flex h-6 w-11 shrink-0 items-center rounded-full p-0.5 transition-colors duration-300 ${
                            isOn ? "justify-end bg-mendly-green" : "justify-start bg-mendly-green/20"
                          }`}
                        >
                          <span className="h-5 w-5 rounded-full bg-white shadow" />
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Live Changing Output Preview */}
                <div className="mt-5 rounded-xl border border-mendly-green/15 bg-mendly-green p-4 text-mendly-cream transition-all duration-300">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-mendly-gold">
                      {currentStep.previewLabel}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-white">
                      <CheckCircle2 className="h-3 w-3 text-mendly-gold" />
                      {currentStep.previewBadge}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-white/95">
                    {currentStep.previewValue}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Clean Interactive Steps (No Duplicate Buttons) */}
          <div className="lg:col-span-5">
            <div className="divide-y divide-mendly-green/10">
              {SPLIT_STEPS.map((step, i) => {
                const isCurrent = activeIndex === i;
                return (
                  <button
                    key={step.tag}
                    type="button"
                    onClick={() => setActiveIndex(i)}
                    onMouseEnter={() => setActiveIndex(i)}
                    className={`w-full border-l-2 py-5 pl-5 text-left transition-all duration-300 ${
                      isCurrent
                        ? "border-mendly-green opacity-100"
                        : "border-transparent opacity-55 hover:opacity-85"
                    }`}
                  >
                    <p className="text-xs font-bold tracking-widest text-mendly-gold">
                      {step.tag}
                    </p>
                    <h3 className="mt-1.5 font-serif text-2xl font-bold text-mendly-green">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-mendly-muted">
                      {step.desc}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 pl-5">
              <Link
                href={PRIMARY_CTA.href}
                className="inline-flex items-center gap-2 rounded-lg bg-mendly-green px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-mendly-green-dark"
              >
                {PRIMARY_CTA.label}
                <ArrowRight className="h-4 w-4 text-mendly-gold" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* 3. Auto-Sliding Carousel (Like Voyc's Quote Slider with Dots & Arrows) */
export function AutoSliderCarousel() {
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setSlide((s) => (s + 1) % DIFFERENTIATORS.length);
    }, 4000);
    return () => clearInterval(id);
  }, []);

  const current = DIFFERENTIATORS[slide];

  return (
    <section className="bg-mendly-mint py-20">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-xs font-bold uppercase tracking-widest text-mendly-gold">
          What Makes Mendly Different
        </p>
        <h2 className="mt-2 font-serif text-3xl font-bold md:text-4xl">
          Five principles behind every system we build.
        </h2>

        <div className="mt-10 rounded-3xl border border-mendly-green/15 bg-white p-8 shadow-lg transition-all duration-500 md:p-12">
          <span className="inline-block rounded-full bg-mendly-mint px-3 py-1 text-xs font-bold text-mendly-green">
            Principle 0{slide + 1} of 0{DIFFERENTIATORS.length}
          </span>
          <h3 className="mt-5 font-serif text-2xl font-bold md:text-3xl">
            “{current.title}”
          </h3>
          <p className="mx-auto mt-4 max-w-2xl text-base text-mendly-muted md:text-lg">
            {current.desc}
          </p>
        </div>

        <div className="mt-6 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() =>
              setSlide((s) => (s - 1 + DIFFERENTIATORS.length) % DIFFERENTIATORS.length)
            }
            aria-label="Previous principle"
            className="rounded-full border border-mendly-green/20 bg-white p-2 text-mendly-green hover:bg-mendly-cream"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div className="flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-xs">
            {DIFFERENTIATORS.map((d, i) => (
              <button
                key={d.title}
                type="button"
                onClick={() => setSlide(i)}
                aria-label={`Slide ${i + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  slide === i ? "w-6 bg-mendly-green" : "w-2 bg-mendly-green/25"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => setSlide((s) => (s + 1) % DIFFERENTIATORS.length)}
            aria-label="Next principle"
            className="rounded-full border border-mendly-green/20 bg-white p-2 text-mendly-green hover:bg-mendly-cream"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

/* 4. Sticky Stacking Scroll Bands + Orbiting Connected Hub */
const STACK_PANELS = [
  {
    bg: "bg-white",
    title: "Nothing to rip and replace",
    desc: "Keep your existing CRM, calendars, and channels. Mendly connects Prospect Research, Qualification, and Sales Tracking around the way your team already works.",
    badge: "Connected Ecosystem",
  },
  {
    bg: "bg-mendly-cream",
    title: "Working smarter on every batch",
    desc: "Public profiles, company activity, and scoring criteria flow straight into one organized research brief—eliminating hours of manual tab switching.",
    badge: "Research Engine",
  },
  {
    bg: "bg-mendly-mint",
    title: "Full pipeline visibility",
    desc: "Track every connection, human-approved opener, reply theme, and follow-up schedule in one place—so warm opportunities never go cold.",
    badge: "Sales Tracker & Insights",
  },
];

export function StickyStackHubs() {
  const orbitNodes = [
    { icon: Sparkles, label: "Research", pos: "top-0 left-1/2 -translate-x-1/2 -translate-y-1/2" },
    { icon: Target, label: "ICP", pos: "top-1/4 right-0 translate-x-1/2" },
    { icon: UserCheck, label: "Review", pos: "bottom-1/4 right-0 translate-x-1/2" },
    { icon: Send, label: "Outreach", pos: "bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2" },
    { icon: Layers, label: "Batches", pos: "bottom-1/4 left-0 -translate-x-1/2" },
    { icon: BarChart3, label: "Insights", pos: "top-1/4 left-0 -translate-x-1/2" },
  ];

  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
        {STACK_PANELS.map((panel, idx) => (
          <div
            key={panel.title}
            style={{ top: `${88 + idx * 20}px` }}
            className={`sticky rounded-3xl border border-mendly-green/15 ${panel.bg} p-8 shadow-lg md:p-12`}
          >
            <div className="grid items-center gap-10 lg:grid-cols-2">
              <div>
                <span className="rounded-full bg-mendly-green px-3 py-1 text-xs font-bold text-mendly-gold">
                  {panel.badge}
                </span>
                <h3 className="mt-4 font-serif text-3xl font-bold md:text-4xl">
                  {panel.title}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-mendly-muted">
                  {panel.desc}
                </p>
              </div>

              {/* Orbiting Connected Hub Diagram */}
              <div className="relative mx-auto flex h-64 w-64 items-center justify-center">
                <div className="animate-orbit relative h-52 w-52 rounded-full border border-dashed border-mendly-green/30">
                  {orbitNodes.map((node) => {
                    const Icon = node.icon;
                    return (
                      <div
                        key={node.label}
                        className={`absolute ${node.pos} flex h-11 w-11 items-center justify-center rounded-xl border border-mendly-green/15 bg-white shadow-md`}
                      >
                        <div className="animate-orbit-reverse">
                          <Icon className="h-5 w-5 text-mendly-green" />
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Center Mendly Real Logo (Transparent Blend) */}
                <div className="absolute flex h-16 w-24 items-center justify-center overflow-hidden rounded-2xl border border-mendly-green/20 bg-white px-1.5 shadow-xl">
                  <Image
                    src="/logo.jpg"
                    alt="Mendly"
                    width={96}
                    height={96}
                    className="h-full w-full object-cover object-center brightness-105 contrast-125 mix-blend-multiply"
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}