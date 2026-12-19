"use client";

import { useCallback, useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  type PanInfo,
} from "framer-motion";
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  PenLine,
  Search,
  Send,
  Target,
  TrendingUp,
  ListChecks,
} from "lucide-react";
import { HOW_IT_WORKS_STEPS } from "@/data/mendly";

/** Autoplay disabled by default; set true to advance automatically every 7s */
const AUTOPLAY = false;
const AUTOPLAY_INTERVAL_MS = 7000;
const SWIPE_THRESHOLD_PX = 55;

interface VisualPanelProps {
  index: number;
  tool: string;
  reducedMotion: boolean;
}

function StepVisualPanel({ index, tool, reducedMotion }: VisualPanelProps) {
  const floatAnim = (delay: number, offset = 6) =>
    reducedMotion
      ? undefined
      : {
          y: [0, -offset, 0],
          transition: {
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut" as const,
            delay,
          },
        };

  return (
    <div className="relative flex min-h-[200px] w-full items-center justify-center overflow-hidden rounded-[20px] bg-[#E6EFEA] p-6 sm:p-8 lg:min-h-full">
      {/* Subtle tonal ring backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-56 w-56 rounded-full border border-[#14352A]/[0.06] sm:h-64 sm:w-64"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-40 w-40 rounded-full border border-[#14352A]/[0.07] sm:h-44 sm:w-44"
      />

      {/* Step 01: Define the target */}
      {index === 0 && (
        <div className="relative flex h-52 w-full max-w-[300px] items-center justify-center sm:h-64">
          <div className="absolute h-44 w-44 rounded-full border-2 border-dashed border-[#14352A]/12" />
          <div className="absolute h-28 w-28 rounded-full border border-mendly-gold/40 bg-white/40" />
          <motion.div
            animate={floatAnim(0, 5)}
            className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full bg-mendly-gold text-[#14352A] shadow-[0_14px_30px_-10px_rgba(217,164,56,0.55)]"
          >
            <Target className="h-7 w-7" strokeWidth={2} />
          </motion.div>
          <motion.div
            animate={floatAnim(0.6, 6)}
            className="absolute left-0 top-5 rounded-xl border border-[#14352A]/[0.08] bg-white px-3.5 py-2 shadow-sm"
          >
            <div className="h-2 w-16 rounded-full bg-[#14352A]/15" />
            <div className="mt-1.5 h-1.5 w-11 rounded-full bg-mendly-gold/55" />
          </motion.div>
          <motion.div
            animate={floatAnim(1.3, 6)}
            className="absolute bottom-5 right-0 rounded-xl border border-[#14352A]/[0.08] bg-white px-3.5 py-2 shadow-sm"
          >
            <span className="text-[11px] font-semibold text-mendly-green">
              {tool}
            </span>
          </motion.div>
          <motion.div
            animate={floatAnim(2.1, 4)}
            className="absolute right-2 top-8 h-3 w-3 rounded-full bg-mendly-gold/70"
          />
        </div>
      )}

      {/* Step 02: Build a prospect list */}
      {index === 1 && (
        <div className="relative flex w-full max-w-[300px] flex-col gap-3">
          <motion.div
            animate={floatAnim(0, 5)}
            className="flex items-center justify-between rounded-xl border border-[#14352A]/[0.08] bg-white px-4 py-3 shadow-sm"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-mendly-gold/20 text-mendly-green">
                <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
              </span>
              <div>
                <div className="h-2 w-24 rounded-full bg-[#14352A]/20" />
                <div className="mt-1.5 h-1.5 w-14 rounded-full bg-[#14352A]/10" />
              </div>
            </div>
            <ListChecks className="h-4 w-4 text-mendly-gold" />
          </motion.div>
          <motion.div
            animate={floatAnim(0.8, 6)}
            className="ml-4 flex items-center gap-3 rounded-xl border border-[#14352A]/[0.08] bg-white px-4 py-3 shadow-sm"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-mendly-gold text-[#14352A]">
              <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
            </span>
            <div className="flex-1">
              <div className="h-2 w-28 rounded-full bg-[#14352A]/20" />
              <div className="mt-1.5 h-1.5 w-16 rounded-full bg-mendly-gold/55" />
            </div>
          </motion.div>
          <motion.div
            animate={floatAnim(1.6, 5)}
            className="flex items-center justify-between rounded-xl border border-[#14352A]/[0.08] bg-white/95 px-4 py-3 shadow-sm"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-mendly-mint text-mendly-green">
                <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
              </span>
              <span className="text-[11px] font-semibold text-mendly-green">
                {tool}
              </span>
            </div>
          </motion.div>
        </div>
      )}

      {/* Step 03: Research each prospect */}
      {index === 2 && (
        <div className="relative flex w-full max-w-[300px] items-center justify-center py-4">
          <motion.div
            animate={floatAnim(0, 5)}
            className="w-full rounded-2xl border border-[#14352A]/[0.08] bg-white p-5 shadow-md"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-mendly-gold text-[#14352A]">
                <Search className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <div className="h-2.5 w-24 rounded-full bg-[#14352A]/20" />
                <div className="mt-2 h-2 w-16 rounded-full bg-[#14352A]/10" />
              </div>
            </div>
            <div className="mt-5 space-y-2.5">
              <div className="h-2 w-full rounded-full bg-mendly-mint" />
              <div className="h-2 w-5/6 rounded-full bg-mendly-gold/40" />
              <div className="h-2 w-4/6 rounded-full bg-[#14352A]/10" />
            </div>
          </motion.div>
          <motion.div
            animate={floatAnim(1.1, 6)}
            className="absolute -bottom-1 right-2 rounded-lg border border-[#14352A]/[0.08] bg-white px-3 py-1.5 shadow-sm"
          >
            <span className="text-[11px] font-semibold text-mendly-green">
              {tool}
            </span>
          </motion.div>
        </div>
      )}

      {/* Step 04: Create a personalized message */}
      {index === 3 && (
        <div className="relative flex w-full max-w-[300px] flex-col gap-3 py-3">
          <motion.div
            animate={floatAnim(0, 5)}
            className="rounded-2xl rounded-bl-sm border border-[#14352A]/[0.08] bg-white p-5 shadow-md"
          >
            <div className="mb-3 flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-mendly-gold text-[#14352A]">
                <PenLine className="h-4 w-4" />
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-wide text-mendly-muted">
                {tool}
              </span>
            </div>
            <div className="space-y-2">
              <div className="h-2 w-full rounded-full bg-[#14352A]/14" />
              <div className="h-2 w-5/6 rounded-full bg-[#14352A]/14" />
              <div className="flex items-center gap-1">
                <div className="h-2 w-1/2 rounded-full bg-mendly-gold/55" />
                <span
                  aria-hidden="true"
                  className={
                    reducedMotion
                      ? "h-3.5 w-[2px] bg-mendly-green"
                      : "h-3.5 w-[2px] animate-pulse bg-mendly-green"
                  }
                />
              </div>
            </div>
          </motion.div>
          <motion.div
            animate={floatAnim(1.2, 6)}
            className="self-end rounded-full border border-[#14352A]/[0.08] bg-white px-3.5 py-1.5 shadow-sm"
          >
            <span className="flex items-center gap-1.5 text-[11px] font-semibold text-mendly-green">
              <Check className="h-3 w-3 text-mendly-gold" strokeWidth={3} />
              <span>Human review</span>
            </span>
          </motion.div>
        </div>
      )}

      {/* Step 05: Send and track */}
      {index === 4 && (
        <div className="relative flex w-full max-w-[300px] flex-col items-center gap-4 py-3">
          <motion.div
            animate={floatAnim(0, 6)}
            className="flex h-16 w-16 items-center justify-center rounded-full bg-mendly-gold text-[#14352A] shadow-[0_14px_30px_-10px_rgba(217,164,56,0.5)]"
          >
            <Send className="h-6 w-6 -translate-x-[1px] translate-y-[1px]" />
          </motion.div>
          <motion.div
            animate={floatAnim(0.9, 5)}
            className="w-full rounded-xl border border-[#14352A]/[0.08] bg-white p-4 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <span className="h-3 w-3 rounded-full bg-mendly-green" />
              <span className="h-[2px] flex-1 bg-mendly-gold/60" />
              <span className="h-3 w-3 rounded-full bg-mendly-gold" />
              <span className="h-[2px] flex-1 bg-[#14352A]/12" />
              <span className="h-3 w-3 rounded-full border-2 border-[#14352A]/20 bg-white" />
            </div>
            <div className="mt-3 flex items-center justify-between">
              <div className="h-1.5 w-10 rounded-full bg-[#14352A]/14" />
              <span className="text-[11px] font-semibold text-mendly-green">
                {tool}
              </span>
              <div className="h-1.5 w-10 rounded-full bg-[#14352A]/10" />
            </div>
          </motion.div>
        </div>
      )}

      {/* Step 06: Improve continuously */}
      {index === 5 && (
        <div className="relative flex w-full max-w-[300px] flex-col gap-3 py-3">
          <motion.div
            animate={floatAnim(0, 5)}
            className="rounded-2xl border border-[#14352A]/[0.08] bg-white p-5 shadow-md"
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-mendly-gold text-[#14352A]">
                <TrendingUp className="h-4.5 w-4.5" />
              </span>
              <span className="text-[11px] font-semibold text-mendly-green">
                {tool}
              </span>
            </div>
            <svg
              viewBox="0 0 220 76"
              fill="none"
              className="h-20 w-full"
              aria-hidden="true"
            >
              <path
                d="M10 62 C 50 56, 70 40, 108 42 C 146 44, 168 18, 210 12"
                stroke="#143628"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <path
                d="M10 62 C 50 56, 70 40, 108 42 C 146 44, 168 18, 210 12 L210 72 L10 72 Z"
                fill="url(#mendlyTrendGrad)"
              />
              <circle cx="108" cy="42" r="5" fill="#FFFFFF" stroke="#D9A438" strokeWidth="3" />
              <circle cx="210" cy="12" r="5.5" fill="#D9A438" />
              <defs>
                <linearGradient id="mendlyTrendGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#A9C9B1" stopOpacity="0.38" />
                  <stop offset="100%" stopColor="#A9C9B1" stopOpacity="0" />
                </linearGradient>
              </defs>
            </svg>
          </motion.div>
          <motion.div
            animate={floatAnim(1.1, 6)}
            className="flex gap-2 self-center"
          >
            <div className="h-2 w-12 rounded-full bg-mendly-green/20" />
            <div className="h-2 w-16 rounded-full bg-mendly-gold/65" />
            <div className="h-2 w-10 rounded-full bg-mendly-green/15" />
          </motion.div>
        </div>
      )}
    </div>
  );
}

const slideVariants = {
  enter: (direction: number) => ({
    x: direction >= 0 ? 48 : -48,
    opacity: 0,
    scale: 0.98,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (direction: number) => ({
    x: direction >= 0 ? -48 : 48,
    opacity: 0,
    scale: 0.98,
  }),
};

const fadeVariants = {
  enter: { opacity: 0 },
  center: { opacity: 1 },
  exit: { opacity: 0 },
};

export default function HowItWorksSlider() {
  const [[activeIndex, direction], setSlide] = useState<[number, number]>([0, 1]);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const total = HOW_IT_WORKS_STEPS.length;
  const current = HOW_IT_WORKS_STEPS[activeIndex];
  const isLast = activeIndex === total - 1;
  const nextStep = HOW_IT_WORKS_STEPS[(activeIndex + 1) % total];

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

  const goTo = useCallback(
    (nextIdx: number, dir?: number) => {
      const wrapped = ((nextIdx % total) + total) % total;
      const computedDir = dir ?? (wrapped > activeIndex ? 1 : -1);
      setSlide([wrapped, computedDir]);
    },
    [activeIndex, total]
  );

  const next = useCallback(() => goTo(activeIndex + 1, 1), [activeIndex, goTo]);
  const prev = useCallback(() => goTo(activeIndex - 1, -1), [activeIndex, goTo]);

  useEffect(() => {
    if (!AUTOPLAY || paused || reducedMotion) return;
    const timer = setInterval(next, AUTOPLAY_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [paused, reducedMotion, next]);

  const handleDragEnd = (
    _: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -SWIPE_THRESHOLD_PX) next();
    else if (info.offset.x > SWIPE_THRESHOLD_PX) prev();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      next();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
    }
  };

  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="relative bg-[#F8F5EE] py-24 lg:py-28"
    >
      {/* Subtle dotted grid + soft sage-mint radial glow behind carousel */}
      <div
        aria-hidden="true"
        className="hero-dot-matrix pointer-events-none absolute inset-0 opacity-45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-clip"
      >
        <div
          className="absolute left-1/2 top-1/2 h-[34rem] w-[52rem] max-w-[95vw] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(169,201,177,0.34) 0%, rgba(230,239,234,0.18) 46%, rgba(248,245,238,0) 74%)",
          }}
        />
      </div>

      <div className="site-container relative z-10">
        {/* Centered Heading Block */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-xs font-bold uppercase tracking-widest text-mendly-gold">
            How Mendly Works
          </p>
          <h2
            id="how-it-works-heading"
            className="mt-3 font-serif text-3xl font-bold text-mendly-green md:text-4xl lg:text-[42px]"
          >
            Six steps from target definition to continuous improvement.
          </h2>
        </motion.div>

        {/* Carousel Region */}
        <motion.div
          role="region"
          aria-roledescription="carousel"
          aria-label="How Mendly Works steps"
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: "easeOut", delay: 0.1 }}
          className="mx-auto mt-12 max-w-[1180px]"
        >
          {/* Screen-reader live region */}
          <div className="sr-only" aria-live="polite" aria-atomic="true">
            Step {current.step} of 0{total}: {current.title}
          </div>

          {/* Card Viewport */}
          <div className="overflow-x-clip">
            <AnimatePresence mode="wait" custom={direction} initial={false}>
              <motion.article
                key={current.step}
                custom={direction}
                variants={reducedMotion ? fadeVariants : slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.5, ease: "easeInOut" }}
                drag={reducedMotion ? false : "x"}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.14}
                onDragEnd={handleDragEnd}
                className="grid cursor-grab overflow-hidden rounded-[28px] border border-[#14352A]/[0.08] bg-white p-5 shadow-[0_24px_60px_-24px_rgba(18,53,42,0.14),0_6px_18px_-8px_rgba(18,53,42,0.06)] active:cursor-grabbing sm:p-7 lg:min-h-[440px] lg:grid-cols-[55%_45%] lg:p-10"
              >
                {/* RIGHT on desktop, TOP on mobile/tablet */}
                <div className="order-1 lg:order-2 lg:pl-8">
                  <StepVisualPanel
                    index={activeIndex}
                    tool={current.tool}
                    reducedMotion={reducedMotion}
                  />
                </div>

                {/* LEFT on desktop, BELOW on mobile/tablet */}
                <div className="order-2 flex flex-col justify-between pt-6 lg:order-1 lg:pr-8 lg:pt-0">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-mendly-gold">
                      STEP {current.step} OF 0{total}
                    </p>
                    <p
                      aria-hidden="true"
                      className="mt-2 font-serif text-[64px] font-bold leading-none text-mendly-gold lg:text-[96px]"
                    >
                      {current.step}
                    </p>
                    <h3 className="mt-3 font-serif text-[30px] font-bold leading-[1.12] text-mendly-green lg:text-[44px]">
                      {current.title}
                    </h3>
                    <p className="mt-4 max-w-[480px] text-[17px] leading-[1.6] text-mendly-muted lg:text-[20px]">
                      {current.desc}
                    </p>
                  </div>

                  {/* Subtle Next / Back to start link */}
                  <div className="mt-8 pt-4">
                    <button
                      type="button"
                      onClick={() => (isLast ? goTo(0, 1) : next())}
                      className="group inline-flex items-center gap-2 rounded-md text-sm font-medium text-mendly-green/80 transition-colors hover:text-mendly-green focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mendly-green/40 focus-visible:ring-offset-2"
                    >
                      <span>
                        {isLast ? "Back to start" : `Next: ${nextStep.title}`}
                      </span>
                      <ArrowRight className="h-4 w-4 text-mendly-gold transition-transform duration-200 group-hover:translate-x-[3px]" />
                    </button>
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>

          {/* Thin Progress Bar Directly Under Card */}
          <div
            aria-hidden="true"
            className="mx-auto mt-5 h-[3px] w-full max-w-[1180px] overflow-hidden rounded-full bg-[#14352A]/[0.08]"
          >
            <motion.div
              className="h-full rounded-full bg-mendly-gold"
              initial={false}
              animate={{ width: `${((activeIndex + 1) / total) * 100}%` }}
              transition={{ duration: reducedMotion ? 0 : 0.45, ease: "easeOut" }}
            />
          </div>

          {/* Voyc-Style Centered Controls */}
          <div className="mt-7 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous step"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#14352A]/15 bg-white text-mendly-green shadow-sm transition-all duration-200 hover:-translate-y-px hover:border-mendly-green/40 hover:bg-mendly-mint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mendly-green/40 focus-visible:ring-offset-2"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div
              role="tablist"
              aria-label="Select step"
              className="inline-flex items-center gap-2 rounded-full border border-[#14352A]/10 bg-white px-4 py-2.5 shadow-sm"
            >
              {HOW_IT_WORKS_STEPS.map((s, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={s.step}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Step ${s.step}: ${s.title}`}
                    onClick={() => goTo(idx)}
                    className={`h-2.5 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mendly-gold focus-visible:ring-offset-2 ${
                      isActive
                        ? "w-8 bg-mendly-gold"
                        : "w-2.5 bg-[#14352A]/20 hover:bg-[#14352A]/40"
                    }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={next}
              aria-label="Next step"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#14352A]/15 bg-white text-mendly-green shadow-sm transition-all duration-200 hover:-translate-y-px hover:border-mendly-green/40 hover:bg-mendly-mint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mendly-green/40 focus-visible:ring-offset-2"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
