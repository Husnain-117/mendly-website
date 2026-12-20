"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import {
  ArrowRight,
  ChartNoAxesCombined,
  ClipboardCheck,
  FileSearch,
  Kanban,
  MessageSquareText,
  UserCheck,
  Workflow,
} from "lucide-react";
import ToolkitCard, { type ToolkitItem } from "./outreach-toolkit/ToolkitCard";

const TOOLKIT_ITEMS: ToolkitItem[] = [
  {
    number: "01",
    stage: "RESEARCH",
    name: "Mendly Prospect Research Engine",
    description:
      "Turns public profiles, company details, and recent activity into a structured research brief.",
    icon: FileSearch,
  },
  {
    number: "02",
    stage: "PERSONALISE",
    name: "Mendly Outreach Assistant",
    description:
      "Drafts personalized opening messages using verified research and a relevant conversation angle.",
    icon: MessageSquareText,
  },
  {
    number: "03",
    stage: "QUALIFY",
    name: "Mendly Lead Qualification Scorecard",
    description:
      "Evaluates relevance, decision-making authority, business fit, activity, and likely need.",
    icon: ClipboardCheck,
  },
  {
    number: "04",
    stage: "PLAN",
    name: "Mendly Campaign Builder",
    description:
      "Organizes focused outreach batches, messaging angles, and scheduled follow-up dates.",
    icon: Workflow,
  },
  {
    number: "05",
    stage: "TRACK",
    name: "Mendly Sales Tracker",
    description:
      "Records outreach status, connections, replies, follow-ups, and conversation outcomes.",
    icon: Kanban,
  },
  {
    number: "06",
    stage: "LEARN",
    name: "Mendly Insight Reports",
    description:
      "Shows which audiences and messaging approaches generate meaningful conversations.",
    icon: ChartNoAxesCombined,
  },
];

export default function OutreachToolkitSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const inViewOnce = useInView(sectionRef, { once: true, margin: "-60px" });
  const isVisible = useInView(sectionRef, { amount: 0.08 });
  const [reducedMotion, setReducedMotion] = useState(false);
  const [activeStage, setActiveStage] = useState<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    const raf = requestAnimationFrame(sync);
    mq.addEventListener("change", sync);
    return () => {
      cancelAnimationFrame(raf);
      mq.removeEventListener("change", sync);
    };
  }, []);

  const reveal = inViewOnce || reducedMotion;

  return (
    <section
      ref={sectionRef}
      id="toolkit"
      aria-labelledby="outreach-toolkit-heading"
      className="relative bg-[#EDF4EF] py-20 md:py-24 lg:py-28"
    >
      {/* Subtle tonal top/bottom hairlines separating section from cream neighbors */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[#A9C9B1]/45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-[#A9C9B1]/45"
      />

      <div className="site-container relative">
        {/* 1. Section Introduction — split left copy / right links on desktop */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          animate={reveal ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: reducedMotion ? 0 : 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12"
        >
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold tracking-[0.18em] text-[#B8821D]">
              RESEARCH-LED OUTREACH
            </p>
            <h2
              id="outreach-toolkit-heading"
              className="mt-3 text-balance font-serif text-3xl font-bold leading-[1.15] text-[#12352A] md:text-4xl lg:text-[42px]"
            >
              From research to real conversations.
            </h2>
            <p className="mt-4 max-w-[62ch] text-[15px] leading-[1.65] text-[#4C5C54] md:text-[16px]">
              Six connected tools help your team understand prospects, prepare
              thoughtful outreach, manage follow-ups, and learn what works.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-7 gap-y-3 shrink-0 lg:pb-1">
            <Link
              href="/products"
              className="group inline-flex items-center gap-1.5 border-b border-[#12352A]/35 pb-0.5 text-sm font-semibold text-[#12352A] transition-colors hover:border-[#12352A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B84B] whitespace-nowrap shrink-0"
            >
              <span>Explore the Toolkit</span>
              <ArrowRight
                aria-hidden="true"
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </Link>
            <Link
              href="/services"
              className="group inline-flex items-center gap-1.5 border-b border-[#1F4D3A]/25 pb-0.5 text-sm font-semibold text-[#1F4D3A] transition-colors hover:border-[#1F4D3A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B84B] whitespace-nowrap shrink-0"
            >
              <span>Explore Services</span>
              <ArrowRight
                aria-hidden="true"
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </motion.div>

        {/* 2. Connected 6-Stage Workflow Indicator */}
        <div
          className="mt-10 rounded-2xl bg-[#FAF7F0] px-4 py-4 ring-1 ring-[#A9C9B1]/45 sm:px-6 lg:mt-12 lg:py-5"
          onMouseLeave={() => setActiveStage(null)}
        >
          <div className="relative">
            {/* Desktop connecting line behind the 6 stages */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[8%] right-[8%] top-[18px] hidden h-px bg-[#A9C9B1]/70 lg:block"
            />
            <motion.div
              aria-hidden="true"
              initial={reducedMotion ? false : { scaleX: 0 }}
              animate={reveal ? { scaleX: 1 } : { scaleX: 0 }}
              transition={{
                duration: reducedMotion ? 0 : 0.9,
                delay: reducedMotion ? 0 : 0.15,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="pointer-events-none absolute left-[8%] right-[8%] top-[18px] hidden h-[2px] origin-left bg-gradient-to-r from-[#1F4D3A] via-[#1F4D3A] to-[#F2B84B] lg:block"
            />

            <ol className="grid grid-cols-2 gap-x-3 gap-y-4 sm:grid-cols-3 lg:grid-cols-6 lg:gap-x-2">
              {TOOLKIT_ITEMS.map((item, idx) => {
                const Icon = item.icon;
                const isSelected = activeStage === idx;
                const isEmphasized = isSelected || (activeStage === null && idx === 0);

                return (
                  <li key={item.number} className="relative flex justify-center">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveStage((prev) => (prev === idx ? null : idx))
                      }
                      onMouseEnter={() => setActiveStage(idx)}
                      aria-pressed={isSelected}
                      className="group flex w-full flex-col items-center gap-2 rounded-xl px-1.5 py-1 text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B84B]"
                    >
                      <span
                        className={`relative z-10 flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-200 ${
                          isSelected
                            ? "border-[#F2B84B] bg-[#12352A] text-[#F2B84B] shadow-[0_6px_14px_-6px_rgba(18,53,42,0.45)]"
                            : isEmphasized
                              ? "border-[#F2B84B]/80 bg-white text-[#12352A]"
                              : "border-[#A9C9B1] bg-white text-[#1F4D3A] group-hover:border-[#1F4D3A] group-hover:text-[#12352A]"
                        }`}
                      >
                        <Icon className="h-4 w-4" strokeWidth={1.85} />
                      </span>

                      <span className="flex items-center gap-1 text-[11px] font-semibold tracking-[0.11em] tabular-nums whitespace-nowrap">
                        <span
                          className={
                            isSelected ? "text-[#B8821D]" : "text-[#1F4D3A]/55"
                          }
                        >
                          {item.number}
                        </span>
                        <span aria-hidden="true" className="text-[#A9C9B1]">
                          —
                        </span>
                        <span
                          className={
                            isSelected ? "text-[#12352A]" : "text-[#1F4D3A]"
                          }
                        >
                          {item.stage}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>

        {/* 3. Connected 6-Tool Grid */}
        <div
          className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
          onMouseLeave={() => setActiveStage(null)}
        >
          {TOOLKIT_ITEMS.map((item, idx) => (
            <ToolkitCard
              key={item.number}
              item={item}
              index={idx}
              isEntered={reveal}
              isSectionInView={isVisible}
              isActive={activeStage === idx}
              isDimmed={activeStage !== null && activeStage !== idx}
              reducedMotion={reducedMotion}
              onSelect={() => setActiveStage(idx)}
            />
          ))}
        </div>

        {/* 4. Human-Reviewed Workflow Strip (visually linked, not a product card) */}
        <div aria-hidden="true" className="flex justify-center">
          <div className="h-7 w-px bg-[#A9C9B1]/85" />
        </div>

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={reveal ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{
            duration: reducedMotion ? 0 : 0.45,
            delay: reducedMotion ? 0 : 0.25,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="mx-auto flex max-w-2xl flex-col items-center justify-center gap-2 border-y border-[#A9C9B1]/70 px-4 py-4 text-center sm:flex-row sm:gap-3.5 sm:text-left"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E4F0E7] text-[#12352A] ring-1 ring-[#A9C9B1]/70">
            <UserCheck className="h-4 w-4" strokeWidth={1.9} />
          </span>
          <p className="text-[13px] leading-[1.5] text-[#4C5C54] sm:text-[14px]">
            <span className="font-bold tracking-[0.12em] text-[#12352A]">
              PEOPLE STAY IN CONTROL
            </span>
            <span aria-hidden="true" className="mx-2 hidden text-[#A9C9B1] sm:inline">
              ·
            </span>
            <span className="block sm:inline">
              Every message is reviewed by a person before it goes out.
            </span>
          </p>
        </motion.div>

        {/* 5. Wider Services Discovery Banner */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          animate={reveal ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{
            duration: reducedMotion ? 0 : 0.5,
            delay: reducedMotion ? 0 : 0.3,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="relative mt-10 overflow-hidden rounded-2xl bg-[#12352A] px-6 py-8 text-[#FAF7F0] shadow-[0_20px_44px_-24px_rgba(18,53,42,0.55)] md:px-10 md:py-10 lg:mt-12"
        >
          <div
            aria-hidden="true"
            className="hero-dark-dots pointer-events-none absolute inset-0 opacity-65"
          />
          <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
            <div className="max-w-2xl">
              <h3 className="text-balance font-serif text-2xl font-semibold leading-[1.22] !text-[#FAF7F0] md:text-[28px]">
                Beyond outreach, Mendly connects your wider business.
              </h3>
              <p className="mt-2.5 text-[14px] leading-[1.65] text-[#E4F0E7]/82 md:text-[15px]">
                From AI communication and CRM to booking, automation, marketing,
                payments, and custom software, we build the systems that help
                businesses work better.
              </p>
            </div>

            <Link
              href="/services"
              className="group inline-flex w-fit items-center gap-2 rounded-xl bg-[#F2B84B] px-5 py-3 text-sm font-semibold text-[#12352A] transition-all duration-200 hover:bg-[#f5c463] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF7F0] focus-visible:ring-offset-2 focus-visible:ring-offset-[#12352A] whitespace-nowrap shrink-0"
            >
              <span>Explore All Services</span>
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
