"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, type LucideIcon } from "lucide-react";
import { PRIMARY_CTA } from "@/data/mendly";

export interface AudiencePanelItem {
  number: string;
  role: string;
  description: string;
  icon: LucideIcon;
}

interface AudiencePanelProps {
  item: AudiencePanelItem;
  index: number;
  isActive: boolean;
  onActivate: () => void;
  onHoverStart: () => void;
  onHoverEnd: () => void;
  onKeyDown: (e: React.KeyboardEvent<HTMLButtonElement>) => void;
  showAutoplayBar: boolean;
  autoplayMs: number;
  paused: boolean;
  reducedMotion: boolean;
}

/**
 * Desktop horizontal expanding panel (>= 1024px)
 */
export function DesktopAudiencePanel({
  item,
  index,
  isActive,
  onActivate,
  onHoverStart,
  onHoverEnd,
  onKeyDown,
  showAutoplayBar,
  autoplayMs,
  paused,
  reducedMotion,
}: AudiencePanelProps) {
  const Icon = item.icon;
  const panelId = `audience-panel-desktop-${index}`;
  const triggerId = `audience-trigger-desktop-${index}`;

  return (
    <div
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
      className="relative h-[460px] min-w-0 overflow-hidden rounded-[24px] border border-white/10"
      style={{
        background: isActive
          ? "linear-gradient(155deg, #1B4E3B 0%, #123628 65%, #0D261C 100%)"
          : "rgba(255,255,255,0.04)",
      }}
    >
      {/* Top 1px gold highlight bar on active panel */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#F2B84B] to-transparent transition-opacity duration-500 ${
          isActive ? "opacity-100" : "opacity-0"
        }`}
      />

      <button
        id={triggerId}
        type="button"
        aria-expanded={isActive}
        aria-controls={panelId}
        onClick={onActivate}
        onKeyDown={onKeyDown}
        className="absolute inset-0 z-10 flex h-full w-full flex-col justify-between p-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#F2B84B]"
      >
        {/* Collapsed state layout */}
        <div
          className={`flex h-full w-full flex-col items-center justify-between transition-opacity duration-300 ${
            isActive ? "pointer-events-none opacity-0" : "opacity-100 delay-150"
          }`}
        >
          <div className="flex flex-col items-center gap-3">
            <span
              aria-hidden="true"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F2B84B]/15 text-[#F2B84B] ring-1 ring-[#F2B84B]/25"
            >
              <Icon className="h-5 w-5" strokeWidth={1.8} />
            </span>
            <span className="font-serif text-sm font-bold text-[#F2B84B]">
              {item.number}
            </span>
          </div>

          <span
            className="whitespace-nowrap font-serif text-[20px] font-semibold tracking-[0.01em] text-[#FAF7F0]/90"
            style={{
              writingMode: "vertical-rl",
              transform: "rotate(180deg)",
            }}
          >
            {item.role}
          </span>
        </div>
      </button>

      {/* Active panel expanded content (fades in after width starts expanding) */}
      <div
        id={panelId}
        role="region"
        aria-labelledby={triggerId}
        className={`relative z-20 flex h-full w-full flex-col justify-between p-8 transition-all ${
          isActive
            ? "pointer-events-auto opacity-100 translate-y-0 duration-500 delay-[250ms]"
            : "pointer-events-none opacity-0 translate-y-3 duration-200 delay-0"
        }`}
        style={{ transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}
      >
        <div className="flex items-center justify-between">
          <span
            aria-hidden="true"
            className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F2B84B]/18 text-[#F2B84B] ring-1 ring-[#F2B84B]/35"
          >
            <Icon className="h-6 w-6" strokeWidth={1.9} />
          </span>
          <span className="font-serif text-2xl font-bold text-[#F2B84B]">
            {item.number}
          </span>
        </div>

        <div className="max-w-[420px]">
          <h3 className="font-serif text-[34px] font-bold leading-[1.12] text-[#FAF7F0] xl:text-[36px]">
            {item.role}
          </h3>
          <p className="mt-4 text-[17px] leading-[1.6] text-[#FAF7F0]/82 xl:text-[18px]">
            {item.description}
          </p>

          <div className="mt-8">
            <Link
              href={PRIMARY_CTA.href}
              tabIndex={isActive ? 0 : -1}
              className="group inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#F2B84B] px-5 py-2.5 text-sm font-semibold text-[#123628] shadow-[0_10px_24px_-10px_rgba(242,184,75,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#f6c66a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF7F0] focus-visible:ring-offset-2 focus-visible:ring-offset-[#123628]"
            >
              <span>{PRIMARY_CTA.label}</span>
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-[3px]"
              />
            </Link>
          </div>
        </div>
      </div>

      {/* Optional subtle autoplay progress bar */}
      {isActive && showAutoplayBar && !reducedMotion && (
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 z-30 h-[2px] bg-white/10"
        >
          <motion.div
            key={`${index}-${paused}`}
            initial={{ scaleX: 0 }}
            animate={paused ? { scaleX: 0 } : { scaleX: 1 }}
            transition={{ duration: autoplayMs / 1000, ease: "linear" }}
            className="h-full origin-left bg-[#F2B84B]"
          />
        </div>
      )}
    </div>
  );
}

/**
 * Tablet & Mobile vertical accordion panel (< 1024px)
 */
export function MobileAudienceAccordionItem({
  item,
  index,
  isActive,
  onActivate,
  onKeyDown,
  reducedMotion,
}: Omit<
  AudiencePanelProps,
  "onHoverStart" | "onHoverEnd" | "showAutoplayBar" | "autoplayMs" | "paused"
>) {
  const Icon = item.icon;
  const panelId = `audience-panel-mobile-${index}`;
  const triggerId = `audience-trigger-mobile-${index}`;

  return (
    <div
      className={`overflow-hidden rounded-[20px] border transition-colors duration-300 ${
        isActive
          ? "border-[#F2B84B]/40 bg-gradient-to-br from-[#1B4E3B] to-[#123628]"
          : "border-white/10 bg-white/[0.04]"
      }`}
    >
      <button
        id={triggerId}
        type="button"
        aria-expanded={isActive}
        aria-controls={panelId}
        onClick={onActivate}
        onKeyDown={onKeyDown}
        className="flex min-h-[76px] w-full items-center justify-between gap-4 px-5 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#F2B84B]"
      >
        <div className="flex min-w-0 items-center gap-3.5">
          <span
            aria-hidden="true"
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ring-1 ${
              isActive
                ? "bg-[#F2B84B]/20 text-[#F2B84B] ring-[#F2B84B]/40"
                : "bg-[#F2B84B]/12 text-[#F2B84B] ring-[#F2B84B]/20"
            }`}
          >
            <Icon className="h-5 w-5" strokeWidth={1.85} />
          </span>
          <div className="min-w-0">
            <span className="block font-serif text-xs font-bold text-[#F2B84B]">
              {item.number}
            </span>
            <h3 className="truncate font-serif text-xl font-bold text-[#FAF7F0]">
              {item.role}
            </h3>
          </div>
        </div>
        <span
          aria-hidden="true"
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 text-[#FAF7F0] transition-transform duration-300 ${
            isActive ? "rotate-90 border-[#F2B84B]/40 text-[#F2B84B]" : ""
          }`}
        >
          <ArrowRight className="h-4 w-4" />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isActive && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={triggerId}
            initial={reducedMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{
              duration: reducedMotion ? 0 : 0.35,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-6 pt-1">
              <p className="text-[16px] leading-[1.6] text-[#FAF7F0]/82">
                {item.description}
              </p>
              <Link
                href={PRIMARY_CTA.href}
                className="group mt-5 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#F2B84B] px-5 py-3 text-sm font-semibold text-[#123628] transition-colors hover:bg-[#f6c66a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF7F0] sm:w-auto"
              >
                <span>{PRIMARY_CTA.label}</span>
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-[3px]"
                />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
