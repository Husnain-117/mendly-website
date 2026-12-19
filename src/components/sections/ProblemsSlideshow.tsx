"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Clock,
  MessageSquareWarning,
  Repeat,
  Route,
  Users,
} from "lucide-react";
import { PROBLEMS } from "@/data/mendly";

const STICKY_BASE_OFFSET_PX = 24;
const STICKY_STEP_PX = 20;
const DEFAULT_NAV_HEIGHT_PX = 68;

const COST_ICONS = [
  Clock,
  MessageSquareWarning,
  Users,
  Route,
  Repeat,
  BarChart3,
];

interface ProblemItem {
  problem: string;
  cost: string;
  solution: string;
  ctaLabel: string;
  ctaHref: string;
}

interface StackingProblemCardProps {
  item: ProblemItem;
  index: number;
  total: number;
  progress: MotionValue<number>;
  stickyEnabled: boolean;
  navHeight: number;
  onMeasureHeight?: (height: number) => void;
}

function StackingProblemCard({
  item,
  index,
  total,
  progress,
  stickyEnabled,
  navHeight,
  onMeasureHeight,
}: StackingProblemCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const isLast = index === total - 1;
  const CostIcon = COST_ICONS[index % COST_ICONS.length];

  // Smoothly scale covered cards toward 0.95 (last card eases subtly to 0.97 under outgoing curtain)
  const rangeStart = isLast ? 0.8 : index / (total - 1);
  const targetScale = isLast ? 0.97 : 0.95;
  const levelsAbove = total - 1 - index;
  const targetDimOpacity = isLast ? 0.08 : Math.min(0.3, levelsAbove * 0.06);

  const scale = useTransform(progress, [rangeStart, 1], [1, targetScale]);
  const dimOpacity = useTransform(
    progress,
    [rangeStart, 1],
    [0, targetDimOpacity]
  );

  useEffect(() => {
    if (!onMeasureHeight || !cardRef.current) return;
    const el = cardRef.current;
    const measure = () => onMeasureHeight(el.getBoundingClientRect().height);
    const raf = requestAnimationFrame(measure);
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [onMeasureHeight]);

  const stickyTop = `calc(var(--nav-height, ${navHeight}px) + ${STICKY_BASE_OFFSET_PX}px + ${
    index * STICKY_STEP_PX
  }px)`;
  const displayNum = `0${index + 1}`;

  return (
    <div
      className={stickyEnabled ? "sticky" : "relative"}
      style={{
        top: stickyEnabled ? stickyTop : undefined,
        zIndex: index + 1,
      }}
    >
      <motion.article
        ref={cardRef}
        style={{
          transformOrigin: "top center",
          scale: stickyEnabled ? scale : 1,
        }}
        className="relative flex w-full flex-col justify-between overflow-clip rounded-2xl border border-mendly-green/15 border-l-4 border-l-mendly-gold bg-white p-6 shadow-[0_14px_36px_rgba(20,53,42,0.08)] will-change-transform lg:min-h-[300px] lg:p-9"
      >
        {/* Soft scroll-linked depth overlay (dims slightly as cards / next section stack above) */}
        <motion.div
          aria-hidden="true"
          style={{ opacity: stickyEnabled ? dimOpacity : 0 }}
          className="pointer-events-none absolute inset-0 rounded-2xl bg-[#14352A]"
        />

        {/* Decorative faint gold serif watermark number in bottom-left */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-12 left-6 select-none font-serif text-[80px] font-bold leading-none text-mendly-gold/10 lg:bottom-14 lg:left-9 lg:text-[96px]"
        >
          {displayNum}
        </span>

        {/* 3-Column Content — balanced spacing & readable 16px body text */}
        <div className="relative z-10 grid items-start gap-6 lg:grid-cols-3 lg:gap-10">
          {/* Left: Problem label + title */}
          <div>
            <span className="text-xs font-bold tracking-wider text-mendly-gold">
              PROBLEM {displayNum}
            </span>
            <h3 className="mt-1.5 font-serif text-xl font-bold leading-snug text-mendly-green lg:text-[24px]">
              {item.problem}
            </h3>
          </div>

          {/* Middle: Pale gold icon badge + What It Costs You */}
          <div>
            <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-mendly-gold/15 text-mendly-gold">
              <CostIcon className="h-[18px] w-[18px]" strokeWidth={2} />
            </div>
            <p className="text-xs font-bold uppercase tracking-wide text-mendly-muted">
              What It Costs You
            </p>
            <p className="mt-2 text-[16px] leading-[1.6] text-mendly-muted">
              {item.cost}
            </p>
          </div>

          {/* Right: Mint box + CheckCircle icon */}
          <div className="rounded-xl bg-mendly-mint p-5">
            <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-mendly-green">
              <CheckCircle2
                className="h-4 w-4 shrink-0 text-mendly-green"
                strokeWidth={2.2}
              />
              <span>How Mendly Fixes It</span>
            </p>
            <p className="mt-2 text-[16px] leading-[1.6] text-mendly-ink">
              {item.solution}
            </p>
          </div>
        </div>

        {/* Footer Row — 1px hairline, progress indicator & dots left, compact CTA right */}
        <div className="relative z-10 mt-6 flex flex-col gap-4 border-t border-[#14352A]/[0.08] pt-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold tabular-nums text-mendly-muted">
              {displayNum} / 0{total}
            </span>
            <div
              aria-hidden="true"
              className="flex items-center gap-1.5"
            >
              {Array.from({ length: total }).map((_, dotIdx) => (
                <span
                  key={dotIdx}
                  className={
                    dotIdx === index
                      ? "h-1.5 w-1.5 rounded-full bg-mendly-gold"
                      : "h-1.5 w-1.5 rounded-full bg-[#14352A]/15"
                  }
                />
              ))}
            </div>
          </div>

          <Link
            href={item.ctaHref}
            className="group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-mendly-green px-4 py-2 text-[13px] font-medium text-[#FAF7F0] transition-all duration-200 hover:-translate-y-px hover:bg-[#1f4d3a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mendly-green/40 focus-visible:ring-offset-2 sm:w-auto"
          >
            <span>{item.ctaLabel}</span>
            <ArrowRight className="h-3.5 w-3.5 text-mendly-gold transition-transform duration-200 group-hover:translate-x-[3px]" />
          </Link>
        </div>
      </motion.article>
    </div>
  );
}

export default function ProblemsSlideshow() {
  const stackRef = useRef<HTMLDivElement>(null);
  const [navHeight, setNavHeight] = useState(DEFAULT_NAV_HEIGHT_PX);
  const [maxCardHeight, setMaxCardHeight] = useState(320);
  const [stickyEnabled, setStickyEnabled] = useState(false);

  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    const updateMode = () => {
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      const isDesktop = window.innerWidth >= 1024;
      const headerEl = document.querySelector("header");
      const measuredNav = headerEl
        ? Math.ceil(headerEl.getBoundingClientRect().height)
        : DEFAULT_NAV_HEIGHT_PX;

      setNavHeight(measuredNav);

      const availableSpace =
        window.innerHeight - measuredNav - STICKY_BASE_OFFSET_PX - 24;
      const canStack =
        !prefersReduced && isDesktop && maxCardHeight <= availableSpace;

      setStickyEnabled(canStack);
    };

    const raf = requestAnimationFrame(updateMode);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    window.addEventListener("resize", updateMode, { passive: true });
    mq.addEventListener("change", updateMode);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", updateMode);
      mq.removeEventListener("change", updateMode);
    };
  }, [maxCardHeight]);

  const handleMeasure = (height: number) => {
    setMaxCardHeight((prev) => (height > prev ? Math.ceil(height) : prev));
  };

  return (
    <section
      id="problems"
      aria-labelledby="problems-heading"
      className="relative z-10 pt-24 pb-20 lg:pt-28 lg:pb-0"
    >
      {/* Centered Heading Block — no button, no bottom divider */}
      <div className="mx-auto max-w-[880px] px-4 text-center sm:px-6 lg:px-8">
        <p className="text-xs font-bold uppercase tracking-widest text-mendly-gold">
          Problems We Solve
        </p>
        <h2
          id="problems-heading"
          className="mt-3 font-serif text-4xl font-bold md:text-5xl"
        >
          Most businesses do not have a technology problem. They have a
          bottleneck problem.
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-mendly-muted">
          Here are the six outbound and operational leaks Mendly is built to
          fix.
        </p>
      </div>

      {/* Stacking Cards Container — 100svh bottom runway lets the next section rise over stuck last card */}
      <div
        ref={stackRef}
        className="mx-auto mt-12 flex max-w-6xl flex-col gap-10 px-4 sm:px-6 lg:px-8 lg:pb-[100svh]"
        style={{ "--nav-height": `${navHeight}px` } as React.CSSProperties}
      >
        {PROBLEMS.map((item, idx) => (
          <StackingProblemCard
            key={item.problem}
            item={item}
            index={idx}
            total={PROBLEMS.length}
            progress={scrollYProgress}
            stickyEnabled={stickyEnabled}
            navHeight={navHeight}
            onMeasureHeight={idx === 0 ? handleMeasure : undefined}
          />
        ))}
      </div>
    </section>
  );
}