"use client";

import { motion } from "framer-motion";
import { Check, MessageSquareText, Search } from "lucide-react";

interface ToolkitMiniVisualProps {
  stageIndex: number;
  isInView: boolean;
  isActive: boolean;
  reducedMotion: boolean;
}

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

/**
 * Abstract, lightweight product-architecture previews for the 6 Mendly
 * outreach tools. Pure CSS/SVG with zero invented metrics, scores, or names.
 * Continuous loops only run while the section is in view and motion is allowed.
 */
export default function ToolkitMiniVisual({
  stageIndex,
  isInView,
  isActive,
  reducedMotion,
}: ToolkitMiniVisualProps) {
  const animateLoop = isInView && !reducedMotion;

  // 01 — Prospect Research Engine: structured brief + gentle magnifying-glass scan
  if (stageIndex === 0) {
    return (
      <div
        aria-hidden="true"
        className="relative flex h-[116px] w-full items-center justify-center overflow-hidden rounded-xl bg-[#FAF7F0] px-4 py-3"
      >
        <div className="relative w-full max-w-[248px] rounded-lg bg-white p-3 shadow-[0_1px_4px_rgba(18,53,42,0.06)] ring-1 ring-[#1F4D3A]/[0.07]">
          <div className="flex items-center gap-2.5">
            <span className="h-7 w-7 shrink-0 rounded-full bg-[#E4F0E7] ring-1 ring-[#A9C9B1]/60" />
            <div className="flex-1 space-y-1.5">
              <div className="h-2 w-2/3 rounded-full bg-[#12352A]/25" />
              <div className="h-1.5 w-2/5 rounded-full bg-[#1F4D3A]/12" />
            </div>
            <div className="h-4 w-10 rounded bg-[#E4F0E7]" />
          </div>

          <div className="mt-2.5 space-y-1.5 border-t border-[#1F4D3A]/[0.06] pt-2">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-10 shrink-0 rounded-full bg-[#F2B84B]/70" />
              <span className="h-1.5 flex-1 rounded-full bg-[#1F4D3A]/12" />
            </div>
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-12 shrink-0 rounded-full bg-[#A9C9B1]/80" />
              <span className="h-1.5 w-4/5 rounded-full bg-[#1F4D3A]/10" />
            </div>
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-8 shrink-0 rounded-full bg-[#A9C9B1]/65" />
              <span className="h-1.5 w-3/5 rounded-full bg-[#1F4D3A]/10" />
            </div>
          </div>

          <motion.div
            animate={
              animateLoop
                ? {
                    x: isActive ? [0, 18, 8, 0] : [0, 14, 4, 0],
                    y: isActive ? [0, -10, -2, 0] : [0, -7, -2, 0],
                  }
                : { x: 0, y: 0 }
            }
            transition={{ duration: 6.4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-2.5 right-3 flex h-7 w-7 items-center justify-center rounded-full bg-[#12352A] text-[#F2B84B] shadow-md ring-2 ring-[#FAF7F0]"
          >
            <Search className="h-3.5 w-3.5" strokeWidth={2.2} />
          </motion.div>
        </div>
      </div>
    );
  }

  // 02 — Outreach Assistant: editable-looking draft preview (no auto-send cue)
  if (stageIndex === 1) {
    return (
      <div
        aria-hidden="true"
        className="relative flex h-[116px] w-full items-center justify-center overflow-hidden rounded-xl bg-[#FAF7F0] px-4 py-3"
      >
        <div className="relative w-full max-w-[248px] rounded-lg bg-white p-3 shadow-[0_1px_4px_rgba(18,53,42,0.06)] ring-1 ring-[#1F4D3A]/[0.07]">
          <div className="mb-2 flex items-center justify-between border-b border-[#1F4D3A]/[0.06] pb-1.5">
            <div className="flex items-center gap-1.5 text-[10px] font-medium text-[#1F4D3A]/75">
              <MessageSquareText className="h-3 w-3 text-[#1F4D3A]" strokeWidth={1.9} />
              <span>Opening draft</span>
            </div>
            <span className="text-[10px] font-medium text-[#1F4D3A]/45">
              Editable
            </span>
          </div>

          <div className="space-y-1.5">
            <motion.div
              animate={animateLoop ? { opacity: [0.65, 1, 0.65] } : { opacity: 1 }}
              transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
              className="h-2 w-11/12 rounded-full bg-[#1F4D3A]/20"
            />
            <div className="h-2 w-full rounded-full bg-[#1F4D3A]/12" />
            <div className="flex items-center gap-1">
              <div className="h-2 w-3/5 rounded-full bg-[#A9C9B1]/65" />
              <motion.span
                animate={animateLoop ? { opacity: [1, 0, 1] } : { opacity: 0.9 }}
                transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
                className="inline-block h-3 w-[1.5px] rounded-full bg-[#F2B84B]"
              />
            </div>
          </div>

          <div className="mt-2.5 flex items-center justify-between pt-1">
            <div className="flex items-center gap-1.5">
              <span className="h-1.5 w-8 rounded-full bg-[#E4F0E7]" />
              <span className="h-1.5 w-6 rounded-full bg-[#E4F0E7]" />
            </div>
            <span className="rounded bg-[#E4F0E7] px-2 py-0.5 text-[9px] font-semibold tracking-wide text-[#1F4D3A]">
              Review
            </span>
          </div>
        </div>
      </div>
    );
  }

  // 03 — Lead Qualification Scorecard: clean criteria checklist (no scores/%)
  if (stageIndex === 2) {
    const rows = [
      { width: "w-16", checked: true, accent: false },
      { width: "w-20", checked: true, accent: true },
      { width: "w-14", checked: true, accent: false },
      { width: "w-18", checked: false, accent: false },
    ];
    return (
      <div
        aria-hidden="true"
        className="relative flex h-[116px] w-full items-center justify-center overflow-hidden rounded-xl bg-[#FAF7F0] px-4 py-3"
      >
        <div className="w-full max-w-[248px] rounded-lg bg-white px-3 py-2.5 shadow-[0_1px_4px_rgba(18,53,42,0.06)] ring-1 ring-[#1F4D3A]/[0.07]">
          <div className="space-y-2">
            {rows.map((row, idx) => (
              <motion.div
                key={idx}
                animate={
                  animateLoop && row.accent
                    ? { opacity: [0.78, 1, 0.78] }
                    : { opacity: 1 }
                }
                transition={{
                  duration: 4.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: idx * 0.4,
                }}
                className="flex items-center gap-2.5"
              >
                <span
                  className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-[4px] transition-colors ${
                    row.checked
                      ? row.accent
                        ? "bg-[#F2B84B] text-[#12352A]"
                        : "bg-[#1F4D3A] text-white"
                      : "bg-[#E4F0E7] ring-1 ring-[#A9C9B1]/70"
                  }`}
                >
                  {row.checked && <Check className="h-2.5 w-2.5" strokeWidth={2.8} />}
                </span>
                <span className={`h-1.5 rounded-full bg-[#1F4D3A]/20 ${row.width}`} />
                <div className="ml-auto flex gap-1">
                  <span
                    className={`h-1.5 w-3 rounded-full ${
                      row.checked ? "bg-[#A9C9B1]" : "bg-[#1F4D3A]/10"
                    }`}
                  />
                  <span
                    className={`h-1.5 w-3 rounded-full ${
                      row.accent ? "bg-[#F2B84B]/80" : row.checked ? "bg-[#A9C9B1]/75" : "bg-[#1F4D3A]/10"
                    }`}
                  />
                  <span
                    className={`h-1.5 w-3 rounded-full ${
                      row.accent ? "bg-[#F2B84B]" : "bg-[#1F4D3A]/10"
                    }`}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 04 — Campaign Builder: organized prospect batches connected to follow-up sequence
  if (stageIndex === 3) {
    return (
      <div
        aria-hidden="true"
        className="relative flex h-[116px] w-full items-center justify-center overflow-hidden rounded-xl bg-[#FAF7F0] px-4 py-3"
      >
        <div className="relative flex w-full max-w-[248px] items-center justify-between gap-2">
          {/* Left: Prospect batch cards */}
          <div className="flex w-[44%] flex-col gap-2">
            {[0, 1].map((batch) => (
              <div
                key={batch}
                className="rounded-lg bg-white px-2.5 py-2 shadow-[0_1px_4px_rgba(18,53,42,0.06)] ring-1 ring-[#1F4D3A]/[0.07]"
              >
                <div className="flex items-center gap-1.5">
                  <span
                    className={`h-2 w-2 rounded-sm ${
                      batch === 0 ? "bg-[#1F4D3A]" : "bg-[#F2B84B]"
                    }`}
                  />
                  <span className="h-1.5 flex-1 rounded-full bg-[#1F4D3A]/20" />
                </div>
                <div className="mt-1.5 flex gap-1">
                  <span className="h-1 flex-1 rounded-full bg-[#E4F0E7]" />
                  <span className="h-1 w-4 rounded-full bg-[#A9C9B1]/65" />
                </div>
              </div>
            ))}
          </div>

          {/* Connecting lines */}
          <svg
            viewBox="0 0 36 68"
            className="h-[68px] w-9 shrink-0"
            fill="none"
          >
            <path
              d="M2 16 C 18 16, 18 34, 34 34"
              stroke="#A9C9B1"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d="M2 52 C 18 52, 18 34, 34 34"
              stroke="#A9C9B1"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <motion.circle
              cx="34"
              cy="34"
              r="3"
              fill="#F2B84B"
              animate={animateLoop ? { scale: [1, 1.35, 1] } : { scale: 1 }}
              transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
            />
          </svg>

          {/* Right: Scheduled follow-up sequence */}
          <div className="w-[42%] rounded-lg bg-white px-2.5 py-2 shadow-[0_1px_4px_rgba(18,53,42,0.06)] ring-1 ring-[#1F4D3A]/[0.07]">
            <div className="relative space-y-2.5 pl-3.5">
              <span className="absolute bottom-1.5 left-[4px] top-1.5 w-[1.5px] bg-[#A9C9B1]/60" />
              {[0, 1, 2].map((step) => (
                <motion.div
                  key={step}
                  animate={
                    animateLoop
                      ? { opacity: [0.55, 1, 0.55] }
                      : { opacity: 1 }
                  }
                  transition={{
                    duration: 4.2,
                    repeat: Infinity,
                    ease: EASE_OUT,
                    delay: step * 0.7,
                  }}
                  className="relative flex items-center gap-1.5"
                >
                  <span
                    className={`absolute -left-3.5 h-2.5 w-2.5 rounded-full ring-2 ring-white ${
                      step === 0
                        ? "bg-[#12352A]"
                        : step === 1
                          ? "bg-[#F2B84B]"
                          : "bg-[#A9C9B1]"
                    }`}
                  />
                  <span className="h-1.5 flex-1 rounded-full bg-[#1F4D3A]/18" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 05 — Sales Tracker: compact 3-column pipeline schematic (no figures)
  if (stageIndex === 4) {
    return (
      <div
        aria-hidden="true"
        className="relative flex h-[116px] w-full items-center justify-center overflow-hidden rounded-xl bg-[#FAF7F0] px-4 py-3"
      >
        <div className="grid w-full max-w-[248px] grid-cols-3 gap-2">
          {[0, 1, 2].map((col) => (
            <div
              key={col}
              className="flex flex-col gap-1.5 rounded-lg bg-[#E4F0E7]/65 p-1.5"
            >
              <div className="flex items-center justify-between px-0.5">
                <span
                  className={`h-1.5 w-8 rounded-full ${
                    col === 1 ? "bg-[#F2B84B]" : "bg-[#1F4D3A]/30"
                  }`}
                />
              </div>
              <motion.div
                animate={
                  animateLoop && col === 1
                    ? { y: [0, -2, 0] }
                    : { y: 0 }
                }
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="rounded bg-white p-1.5 shadow-[0_1px_2px_rgba(18,53,42,0.05)] ring-1 ring-[#1F4D3A]/[0.06]"
              >
                <div className="h-1.5 w-4/5 rounded-full bg-[#1F4D3A]/20" />
                <div className="mt-1 h-1 w-1/2 rounded-full bg-[#A9C9B1]/75" />
              </motion.div>
              {col !== 2 && (
                <div className="rounded bg-white/85 p-1.5 ring-1 ring-[#1F4D3A]/[0.05]">
                  <div className="h-1.5 w-3/4 rounded-full bg-[#1F4D3A]/15" />
                  <div className="mt-1 h-1 w-2/5 rounded-full bg-[#1F4D3A]/10" />
                </div>
              )}
              {col === 2 && (
                <motion.div
                  animate={
                    animateLoop
                      ? { opacity: [0.65, 1, 0.65] }
                      : { opacity: 1 }
                  }
                  transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                  className="flex items-center justify-center rounded bg-[#12352A] py-2 text-[#F2B84B]"
                >
                  <Check className="h-3 w-3" strokeWidth={2.6} />
                </motion.div>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  // 06 — Insight Reports: clean abstract comparison bars + smooth trend curve
  const bars = [
    { h: 24, tone: "bg-[#A9C9B1]/70" },
    { h: 36, tone: "bg-[#A9C9B1]" },
    { h: 30, tone: "bg-[#1F4D3A]/45" },
    { h: 48, tone: "bg-[#1F4D3A]/80" },
    { h: 42, tone: "bg-[#F2B84B]/85" },
    { h: 56, tone: "bg-[#12352A]" },
  ];

  return (
    <div
      aria-hidden="true"
      className="relative flex h-[116px] w-full items-center justify-center overflow-hidden rounded-xl bg-[#FAF7F0] px-4 py-3"
    >
      <div className="relative flex h-[86px] w-full max-w-[248px] items-end justify-between rounded-lg bg-white px-3.5 pb-3 pt-4 shadow-[0_1px_4px_rgba(18,53,42,0.06)] ring-1 ring-[#1F4D3A]/[0.07]">
        {/* Subtle horizontal baseline grid */}
        <div className="pointer-events-none absolute inset-x-3.5 top-4 space-y-4">
          <div className="h-px w-full bg-[#1F4D3A]/[0.06]" />
          <div className="h-px w-full bg-[#1F4D3A]/[0.06]" />
          <div className="h-px w-full bg-[#1F4D3A]/[0.06]" />
        </div>

        {/* Trend line overlay */}
        <svg
          viewBox="0 0 220 56"
          className="pointer-events-none absolute inset-x-3.5 top-3.5 h-14 w-[calc(100%-1.75rem)]"
          fill="none"
          preserveAspectRatio="none"
        >
          <motion.path
            d="M4 46 C 42 36, 78 40, 114 24 C 148 10, 178 16, 214 6"
            stroke="#F2B84B"
            strokeWidth="2"
            strokeLinecap="round"
            initial={false}
            animate={
              animateLoop
                ? { pathLength: [0.85, 1, 0.85], opacity: [0.7, 1, 0.7] }
                : { pathLength: 1, opacity: 0.9 }
            }
            transition={{ duration: 5.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </svg>

        {bars.map((bar, idx) => (
          <motion.span
            key={idx}
            style={{ height: bar.h }}
            animate={
              animateLoop
                ? {
                    scaleY: [0.92, 1.04, 0.92],
                  }
                : { scaleY: 1 }
            }
            transition={{
              duration: 4.8 + (idx % 3) * 0.45,
              repeat: Infinity,
              ease: "easeInOut",
              delay: idx * 0.22,
            }}
            className={`relative z-10 w-5 origin-bottom rounded-t-sm ${bar.tone}`}
          />
        ))}
      </div>
    </div>
  );
}
