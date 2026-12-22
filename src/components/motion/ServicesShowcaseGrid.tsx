"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Calendar,
  CheckSquare,
  GitBranch,
  MessageCircle,
  PenTool,
  Search,
  ShieldCheck,
  Target,
} from "lucide-react";
import { CORE_SERVICES } from "@/data/mendly";
import ServiceMiniAnimation from "@/components/motion/ServiceMiniAnimations";

const SERVICE_ICONS = [
  Search,
  Target,
  CheckSquare,
  PenTool,
  MessageCircle,
  Calendar,
  GitBranch,
  BarChart3,
];

const FILTER_TABS = [
  { id: "all", label: "All 8 Services" },
  { id: "research", label: "Research & Scoring (01–04)" },
  { id: "messaging", label: "Messaging & CRM (05–08)" },
] as const;

type FilterId = (typeof FILTER_TABS)[number]["id"];

export default function ServicesShowcaseGrid() {
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeFilter, setActiveFilter] = useState<FilterId>("all");
  const [highlightedIndex, setHighlightedIndex] = useState<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 80%", "start 30%"],
  });
  const lineScaleX = useTransform(scrollYProgress, [0, 1], [0.1, 1]);

  const visibleServices = CORE_SERVICES.map((srv, idx) => ({ srv, idx })).filter(
    ({ idx }) => {
      if (activeFilter === "research") return idx < 4;
      if (activeFilter === "messaging") return idx >= 4;
      return true;
    }
  );

  const handleStepClick = (idx: number) => {
    setActiveFilter("all");
    setHighlightedIndex(idx);
    const el = document.getElementById(`service-card-${idx}`);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  return (
    <section
      ref={sectionRef}
      className="bg-mendly-mint py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading & Intro */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-mendly-gold">
            Services & Solutions
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold text-mendly-green md:text-5xl">
            From research to real conversations
          </h2>
          <p className="mt-4 text-base text-mendly-muted md:text-lg">
            Every Mendly service connects research, qualification, human-reviewed
            messaging, and CRM follow-through, one focused workflow at a time.
          </p>
        </div>

        {/* 8-Step Horizontal Stepper */}
        <div className="relative mx-auto mt-12 max-w-5xl">
          <div
            aria-hidden="true"
            className="absolute left-6 right-6 top-5 hidden h-0.75 rounded-full bg-mendly-green/15 lg:block"
          >
            <motion.div
              style={{ scaleX: reduced ? 1 : lineScaleX }}
              className="h-full w-full origin-left rounded-full bg-linear-to-r from-mendly-green to-mendly-gold"
            />
          </div>

          <div className="relative z-10 grid grid-cols-4 gap-3 sm:grid-cols-8">
            {CORE_SERVICES.map((srv, idx) => {
              const Icon = SERVICE_ICONS[idx];
              const isHighlighted = highlightedIndex === idx;
              return (
                <button
                  key={srv.slug}
                  type="button"
                  onClick={() => handleStepClick(idx)}
                  className="group flex flex-col items-center gap-1.5 text-center"
                >
                  <motion.span
                    whileHover={reduced ? undefined : { y: -3, scale: 1.06 }}
                    transition={{ duration: 0.2 }}
                    className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors duration-200 ${
                      isHighlighted
                        ? "border-mendly-gold bg-hero-pine text-mendly-gold shadow-md"
                        : "border-mendly-green/20 bg-white text-mendly-green group-hover:border-mendly-gold"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </motion.span>
                  <span className="text-[11px] font-bold text-mendly-green">
                    {srv.number}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3 Filter Tabs with Sliding Dark Green Pill */}
        <div className="mt-12 flex justify-center">
          <div className="inline-flex flex-wrap justify-center gap-1.5 rounded-2xl border border-mendly-green/12 bg-white p-1.5 shadow-2xs">
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveFilter(tab.id);
                    setHighlightedIndex(null);
                  }}
                  className={`relative rounded-xl px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    isActive
                      ? "text-hero-cream"
                      : "text-mendly-green/75 hover:text-mendly-green"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="service-grid-pill"
                      transition={{ type: "spring", stiffness: 320, damping: 28 }}
                      className="absolute inset-0 rounded-xl bg-hero-pine"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 4-Column Service Grid (4 desktop, 2 tablet, 1 mobile) */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {visibleServices.map(({ srv, idx }, pos) => {
            const Icon = SERVICE_ICONS[idx];
            const isHighlighted = highlightedIndex === idx;

            return (
              <motion.div
                id={`service-card-${idx}`}
                key={srv.slug}
                initial={reduced ? false : { opacity: 0.9, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={reduced ? undefined : { y: -6 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.4,
                  delay: reduced ? 0 : pos * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`group flex flex-col justify-between rounded-2xl border bg-white p-5 transition-colors duration-200 ${
                  isHighlighted
                    ? "border-mendly-gold shadow-[0_18px_36px_-14px_rgba(224,169,59,0.45)]"
                    : "border-mendly-green/14 shadow-xs hover:border-mendly-gold/75 hover:shadow-[0_18px_36px_-16px_rgba(19,52,40,0.2)]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold tracking-wider text-mendly-gold">
                      {srv.number} • SERVICE
                    </span>
                    <motion.span
                      whileHover={reduced ? undefined : { rotate: 8, scale: 1.08 }}
                      className="flex h-8 w-8 items-center justify-center rounded-lg bg-mendly-mint text-mendly-green"
                    >
                      <Icon className="h-4 w-4" />
                    </motion.span>
                  </div>

                  <h3 className="mt-3 font-serif text-xl font-bold text-mendly-green">
                    {srv.title}
                  </h3>

                  <p className="mt-2 text-xs leading-relaxed text-mendly-muted">
                    {srv.shortDesc}
                  </p>

                  <div className="mt-4">
                    <ServiceMiniAnimation index={idx} />
                  </div>
                </div>

                <Link
                  href={`/services/${srv.slug}`}
                  className="mt-5 inline-flex items-center gap-1.5 border-t border-mendly-green/10 pt-3.5 text-xs font-bold text-mendly-green group-hover:text-mendly-gold"
                >
                  <span>View Details</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* 3. End Strip */}
        <div className="mt-14 flex items-center justify-center gap-3 rounded-2xl border border-mendly-green/15 bg-white px-6 py-4 text-center shadow-xs">
          <ShieldCheck className="h-5 w-5 shrink-0 text-mendly-gold" />
          <p className="text-sm font-semibold text-mendly-green">
            People stay in control: every message is reviewed by a person before
            it goes out.
          </p>
        </div>
      </div>
    </section>
  );
}