"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, type LucideIcon } from "lucide-react";
import ToolkitMiniVisual from "./ToolkitMiniVisuals";

export interface ToolkitItem {
  number: string;
  stage: string;
  name: string;
  description: string;
  icon: LucideIcon;
}

interface ToolkitCardProps {
  item: ToolkitItem;
  index: number;
  isEntered: boolean;
  isSectionInView: boolean;
  isActive: boolean;
  isDimmed: boolean;
  reducedMotion: boolean;
  onSelect: () => void;
}

export default function ToolkitCard({
  item,
  index,
  isEntered,
  isSectionInView,
  isActive,
  isDimmed,
  reducedMotion,
  onSelect,
}: ToolkitCardProps) {
  const Icon = item.icon;

  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, y: 18 }}
      animate={
        isEntered || reducedMotion
          ? { opacity: isDimmed ? 0.62 : 1, y: 0 }
          : { opacity: 0, y: 18 }
      }
      transition={{
        duration: reducedMotion ? 0 : 0.45,
        delay: reducedMotion ? 0 : Math.min(index * 0.06, 0.3),
        ease: [0.16, 1, 0.3, 1],
      }}
      onMouseEnter={onSelect}
      onFocusCapture={onSelect}
      className="h-full"
    >
      <Link
        href="/products"
        className={`group flex h-full flex-col rounded-2xl bg-white p-6 transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B84B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#EDF4EF] ${
          isActive
            ? "border border-[#1F4D3A]/45 shadow-[0_14px_30px_-14px_rgba(18,53,42,0.2)] -translate-y-1"
            : "border border-[#A9C9B1]/55 shadow-[0_4px_16px_-10px_rgba(18,53,42,0.1)] hover:-translate-y-1 hover:border-[#1F4D3A]/35 hover:shadow-[0_14px_30px_-14px_rgba(18,53,42,0.18)]"
        }`}
      >
        {/* Top row: quiet unboxed editorial index + stage label + consistent icon */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] tabular-nums">
            <span
              className={`transition-colors duration-200 ${
                isActive ? "text-[#B8821D]" : "text-[#1F4D3A]/60"
              }`}
            >
              {item.number}
            </span>
            <span aria-hidden="true" className="text-[#A9C9B1]">
              ·
            </span>
            <span className="text-[#1F4D3A]">{item.stage}</span>
          </div>

          <span
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors duration-200 ${
              isActive
                ? "bg-[#12352A] text-[#F2B84B]"
                : "bg-[#E4F0E7] text-[#1F4D3A] group-hover:bg-[#12352A] group-hover:text-[#F2B84B]"
            }`}
          >
            <Icon className="h-[18px] w-[18px]" strokeWidth={1.85} />
          </span>
        </div>

        {/* Tool Title & Concise Copy */}
        <div className="mt-5 flex-1">
          <h3 className="flex items-start justify-between gap-2 font-serif text-[20px] font-semibold leading-[1.28] text-[#12352A]">
            <span className="text-balance">{item.name}</span>
            <ArrowUpRight
              aria-hidden="true"
              className="mt-1 h-4 w-4 shrink-0 text-[#1F4D3A]/35 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1F4D3A]"
              strokeWidth={1.9}
            />
          </h3>
          <p className="mt-2.5 text-[14px] leading-[1.6] text-[#4C5C54]">
            {item.description}
          </p>
        </div>

        {/* Compact Miniature Visual */}
        <div className="mt-5">
          <ToolkitMiniVisual
            stageIndex={index}
            isInView={isSectionInView}
            isActive={isActive}
            reducedMotion={reducedMotion}
          />
        </div>
      </Link>
    </motion.div>
  );
}
