"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  AudioLines,
  BadgeCheck,
  CalendarRange,
  Lightbulb,
  MessageSquareText,
  Radar,
  Target,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import ServiceMiniVisual from "./ServiceMiniVisuals";

export interface ServiceBentoMeta {
  category: string;
  icon: LucideIcon;
  featuredDark?: boolean;
  isWide?: boolean;
  bentoSpanClass: string;
}

/** Editable category chip labels & icons mapped by service number (01–08) */
export const SERVICE_CARD_META: Record<string, ServiceBentoMeta> = {
  "01": {
    category: "Research",
    icon: Radar,
    featuredDark: true,
    isWide: true,
    bentoSpanClass: "md:col-span-2 xl:col-span-2",
  },
  "02": {
    category: "Research",
    icon: Target,
    bentoSpanClass: "md:col-span-1 xl:col-span-1",
  },
  "03": {
    category: "Research",
    icon: BadgeCheck,
    bentoSpanClass: "md:col-span-1 xl:col-span-1",
  },
  "04": {
    category: "Outreach",
    icon: MessageSquareText,
    bentoSpanClass: "md:col-span-1 xl:col-span-1",
  },
  "05": {
    category: "Outreach",
    icon: Lightbulb,
    bentoSpanClass: "md:col-span-1 xl:col-span-1",
  },
  "06": {
    category: "Planning",
    icon: CalendarRange,
    isWide: true,
    bentoSpanClass: "md:col-span-2 xl:col-span-2",
  },
  "07": {
    category: "Planning",
    icon: Workflow,
    isWide: true,
    bentoSpanClass: "md:col-span-2 xl:col-span-2",
  },
  "08": {
    category: "Intelligence",
    icon: AudioLines,
    isWide: true,
    bentoSpanClass: "md:col-span-2 xl:col-span-2",
  },
};

export interface ServiceCardProps {
  slug: string;
  number: string;
  title: string;
  shortDesc: string;
  index: number;
  inView: boolean;
  reducedMotion: boolean;
}

export default function ServiceCard({
  slug,
  number,
  title,
  shortDesc,
  index,
  inView,
  reducedMotion,
}: ServiceCardProps) {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const rafRef = useRef<number>(0);

  const meta = SERVICE_CARD_META[number] ?? SERVICE_CARD_META["02"];
  const Icon = meta.icon;
  const isDark = Boolean(meta.featuredDark);
  const isWide = Boolean(meta.isWide);

  // Subtle GPU-friendly cursor spotlight via CSS variables (desktop fine pointers only)
  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (reducedMotion || !cardRef.current) return;
    if (typeof window !== "undefined" && !window.matchMedia("(pointer: fine)").matches) {
      return;
    }
    const el = cardRef.current;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      el.style.setProperty("--mx", `${x}px`);
      el.style.setProperty("--my", `${y}px`);
    });
  };

  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, y: 24 }}
      animate={inView || reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{
        duration: reducedMotion ? 0.25 : 0.6,
        delay: reducedMotion ? 0 : index * 0.07,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`h-full min-w-0 ${meta.bentoSpanClass}`}
    >
      <Link
        ref={cardRef}
        href={`/services/${slug}`}
        onMouseMove={handleMouseMove}
        aria-label={`${title} — learn more about service ${number}`}
        className={`group relative flex h-full w-full flex-col overflow-hidden rounded-[24px] p-7 transition-[transform,box-shadow,border-color] duration-250 ease-out hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mendly-gold focus-visible:ring-offset-2 sm:p-8 ${
          isDark
            ? "border border-white/10 bg-[#123628] text-[#FAF7F0] shadow-[0_14px_36px_-12px_rgba(10,30,22,0.42)] hover:border-mendly-gold/45 hover:shadow-[0_22px_48px_-14px_rgba(10,30,22,0.52)]"
            : "border border-[#14352A]/[0.08] bg-white text-mendly-ink shadow-[0_1px_2px_rgba(20,53,42,0.04),0_12px_32px_rgba(20,53,42,0.06)] hover:border-mendly-gold/45 hover:shadow-[0_18px_40px_-10px_rgba(20,53,42,0.12)]"
        }`}
      >
        {/* Dark featured card subtle dotted pattern */}
        {isDark && (
          <div
            aria-hidden="true"
            className="hero-dark-dots pointer-events-none absolute inset-0 opacity-50"
          />
        )}

        {/* Cursor-tracking radial spotlight (240px soft gold/mint glow) */}
        {!reducedMotion && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background: isDark
                ? "radial-gradient(240px circle at var(--mx, 50%) var(--my, 50%), rgba(242,184,75,0.14), transparent 70%)"
                : "radial-gradient(240px circle at var(--mx, 50%) var(--my, 50%), rgba(169,201,177,0.22), rgba(246,231,193,0.12) 45%, transparent 72%)",
            }}
          />
        )}

        {/* Small cards get a subtle oversized outline icon watermark bottom-right */}
        {!isWide && (
          <Icon
            aria-hidden="true"
            strokeWidth={1.25}
            className="pointer-events-none absolute -bottom-5 -right-5 h-36 w-36 text-[#14352A]/[0.055] transition-transform duration-300 group-hover:scale-105"
          />
        )}

        {/* Card inner body */}
        <div
          className={`relative z-10 grid flex-1 gap-6 ${
            isWide ? "lg:grid-cols-[1.12fr_0.88fr] lg:items-stretch" : ""
          }`}
        >
          {/* Text column */}
          <div className="flex min-w-0 flex-col">
            {/* Top row: 44px rounded-square icon badge + gold serif number */}
            <div className="flex items-center justify-between gap-4">
              <span
                aria-hidden="true"
                className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-transform duration-250 ease-out group-hover:-rotate-3 ${
                  isDark
                    ? "bg-[#F2B84B]/16 text-[#F2B84B] ring-1 ring-[#F2B84B]/25"
                    : "bg-[#F6E7C1] text-mendly-green"
                }`}
              >
                <Icon className="h-5 w-5" strokeWidth={2} />
              </span>

              <span
                className={`font-serif text-xl font-bold tabular-nums ${
                  isDark ? "text-[#F2B84B]" : "text-mendly-gold"
                }`}
              >
                {number}
              </span>
            </div>

            {/* Category chip */}
            <span
              className={`mt-5 inline-flex w-fit items-center rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] ${
                isDark
                  ? "bg-white/10 text-[#E4F0E7]"
                  : "bg-mendly-mint text-mendly-green"
              }`}
            >
              {meta.category}
            </span>

            {/* Title */}
            <h3
              className={`mt-3 font-serif font-bold leading-snug ${
                isWide ? "text-2xl sm:text-[28px]" : "text-[22px] sm:text-2xl"
              } ${isDark ? "text-[#FAF7F0]" : "text-mendly-green"}`}
            >
              {title}
            </h3>

            {/* Description */}
            <p
              className={`mt-2.5 text-[15px] leading-[1.6] sm:text-[16px] ${
                isDark ? "text-[#E4F0E7]/85" : "text-mendly-muted"
              }`}
            >
              {shortDesc}
            </p>
          </div>

          {/* Mini SVG/CSS visual panel for wide cards (01, 06, 07, 08) */}
          {isWide && (
            <div className="min-w-0">
              <ServiceMiniVisual slug={slug} reducedMotion={reducedMotion} />
            </div>
          )}
        </div>

        {/* Footer row pinned to bottom with hairline separator */}
        <div
          className={`relative z-10 mt-6 flex items-center justify-between border-t pt-4 text-sm font-semibold ${
            isDark
              ? "border-white/10 text-[#F2B84B]"
              : "border-[#14352A]/[0.08] text-mendly-green"
          }`}
        >
          <span>Learn more</span>
          <ArrowRight
            aria-hidden="true"
            className="h-4 w-4 transition-transform duration-250 ease-out group-hover:translate-x-1"
          />
        </div>
      </Link>
    </motion.div>
  );
}
