"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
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

/* 2. Sticky Split-Scroll Feature Section (Like Voyc's "A System built around your business") */
const SPLIT_STEPS = [
  {
    tag: "01 • RESEARCH",
    title: "Analyse first, then personalise",
    desc: "Mendly turns public profiles, company details, and recent activity into a verified research brief before anyone writes a word.",
    activeToggle: 0,
  },
  {
    tag: "02 • QUALIFY",
    title: "Spot the right buyer, skip the noise",
    desc: "Score relevance, decision-making authority, business fit, and activity level so your team never wastes time on poor-fit contacts.",
    activeToggle: 1,
  },
  {
    tag: "03 • HUMAN REVIEW",
    title: "AI drafts. People stay in charge.",
    desc: "Every outreach opener and follow-up is reviewed and approved by a human—protecting your reputation across LinkedIn and email.",
    activeToggle: 2,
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

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SPLIT_STEPS.length);
    }, 3200);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-widest text-mendly-gold">
            Research-First Outbound OS
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold md:text-5xl">
            Catch the bottlenecks costing you pipeline.
          </h2>
        </div>

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-12">
          {/* Left Sticky Interactive Card */}
          <div className="lg:sticky lg:top-24 lg:col-span-7">
            <div className="rounded-3xl border border-mendly-green/15 bg-mendly-mint/60 p-6 shadow-sm md:p-8">
              <div className="rounded-2xl border border-mendly-green/10 bg-white p-6 shadow-md">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-2xl font-bold text-mendly-green">
                    A System built around <em>your workflow</em>
                  </h3>
                  <span className="rounded-full bg-mendly-mint px-3 py-1 text-xs font-semibold text-mendly-green">
                    Human-Reviewed
                  </span>
                </div>

                <div className="mt-6 space-y-3">
                  {TOGGLE_ROWS.map((row, idx) => {
                    const isOn = idx <= activeIndex + 1;
                    return (
                      <div
                        key={row.name}
                        className={`flex items-center justify-between rounded-xl border p-4 transition-all duration-500 ${
                          isOn
                            ? "border-mendly-green/25 bg-mendly-cream shadow-xs"
                            : "border-mendly-green/10 bg-white opacity-70"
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
                          className={`flex h-6 w-11 items-center rounded-full p-0.5 transition-colors duration-500 ${
                            isOn ? "bg-mendly-green justify-end" : "bg-mendly-green/20 justify-start"
                          }`}
                        >
                          <span className="h-5 w-5 rounded-full bg-white shadow" />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right Scrollable Highlight Steps */}
          <div className="space-y-8 lg:col-span-5">
            {SPLIT_STEPS.map((step, i) => {
              const isCurrent = activeIndex === i;
              return (
                <div
                  key={step.tag}
                  onMouseEnter={() => setActiveIndex(i)}
                  className={`rounded-2xl border p-6 transition-all duration-500 ${
                    isCurrent
                      ? "border-mendly-green bg-white shadow-lg"
                      : "border-mendly-green/10 bg-white/60 opacity-80"
                  }`}
                >
                  <p className="text-xs font-bold tracking-widest text-mendly-gold">
                    {step.tag}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-bold">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-mendly-muted">
                    {step.desc}
                  </p>
                  <Link
                    href={PRIMARY_CTA.href}
                    className="mt-4 inline-flex items-center gap-2 rounded-lg bg-mendly-green px-4 py-2 text-xs font-semibold text-white"
                  >
                    {PRIMARY_CTA.label}
                    <ArrowRight className="h-3.5 w-3.5 text-mendly-gold" />
                  </Link>
                </div>
              );
            })}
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

/* 4. Sticky Stacking Scroll Bands + Orbiting Connected Hub (Like Voyc's "Nothing to replace" Stack) */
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

                {/* Center Mendly Core */}
                <div className="absolute flex h-20 w-20 flex-col items-center justify-center rounded-2xl bg-mendly-green text-white shadow-xl">
                  <span className="font-serif text-sm font-bold">MENDLY</span>
                  <span className="text-[10px] text-mendly-gold">CORE</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}