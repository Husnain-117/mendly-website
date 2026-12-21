"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CORE_SERVICES } from "@/data/mendly";
import MagneticButton from "@/components/motion/MagneticButton";

export default function OrbitEcosystem() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const active = CORE_SERVICES[selectedIdx];

  return (
    <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
      {/* Left: Interactive Orbit Ring */}
      <div className="relative mx-auto flex h-88 w-full max-w-md items-center justify-center sm:h-104">
        {/* Outer subtle rings */}
        <div
          aria-hidden="true"
          className="absolute h-72 w-72 rounded-full border border-dashed border-[#E0A93B]/35 sm:h-92 sm:w-92"
        />
        <div
          aria-hidden="true"
          className="animate-orbit absolute h-48 w-48 rounded-full border border-[#E5F0EB]/20 sm:h-60 sm:w-60"
        />

        {/* Center Core */}
        <div className="relative z-10 flex h-28 w-28 flex-col items-center justify-center rounded-full border border-[#E0A93B]/50 bg-hero-forest text-center shadow-[0_0_45px_rgba(224,169,59,0.22)] sm:h-32 sm:w-32">
          <span className="font-serif text-xl font-bold text-[#F8F5EE]">
            mendly<span className="text-[#E0A93B]">.</span>
          </span>
          <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-widest text-[#E5F0EB]/80">
            Core OS
          </span>
        </div>

        {/* 8 Orbiting Service Nodes */}
        {CORE_SERVICES.map((srv, idx) => {
          const angle = (idx / CORE_SERVICES.length) * Math.PI * 2 - Math.PI / 2;
          const radiusPct = 42;
          const left = `${50 + radiusPct * Math.cos(angle)}%`;
          const top = `${50 + radiusPct * Math.sin(angle)}%`;
          const isSelected = idx === selectedIdx;

          return (
            <button
              key={srv.slug}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              style={{ left, top }}
              className={`absolute z-20 -translate-x-1/2 -translate-y-1/2 rounded-xl border px-2.5 py-1.5 text-xs font-semibold transition-all duration-200 ${
                isSelected
                  ? "scale-110 border-[#E0A93B] bg-[#E0A93B] text-[#133428] shadow-lg"
                  : "border-[#E5F0EB]/25 bg-[#133428]/95 text-[#F8F5EE] hover:border-[#E0A93B]/70"
              }`}
            >
              {srv.number}
            </button>
          );
        })}
      </div>

      {/* Right: Selected Service Detail Card */}
      <div className="rounded-3xl border border-[#E5F0EB]/18 bg-hero-forest/45 p-7 backdrop-blur-sm sm:p-9">
        <div className="flex items-center gap-3 text-xs">
          <span className="font-bold tracking-widest text-[#E0A93B]">
            SERVICE {active.number} OF 08
          </span>
          <span className="rounded-full bg-[#E5F0EB]/12 px-3 py-1 font-medium text-[#E5F0EB]">
            Click nodes 01–08 to explore
          </span>
        </div>

        <h3 className="mt-4 font-serif text-2xl font-bold text-[#F8F5EE] sm:text-3xl">
          {active.title}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-[#E5F0EB]/85 sm:text-base">
          {active.whatMendlyDoes}
        </p>

        <div className="mt-5 rounded-xl border border-[#E5F0EB]/15 bg-[#133428]/70 p-4">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#E0A93B]">
            Good Fit When
          </p>
          <p className="mt-1 text-sm text-[#F8F5EE]/90">{active.goodFitWhen}</p>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <MagneticButton href={`/services/${active.slug}`} variant="gold">
            View {active.title}
          </MagneticButton>
          <Link
            href="/book-demo"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E5F0EB] hover:text-[#E0A93B]"
          >
            Book a Demo <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}