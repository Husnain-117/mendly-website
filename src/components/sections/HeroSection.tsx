"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { PRIMARY_CTA, SECONDARY_CTA } from "@/data/mendly";
import HeroTrustStrip from "@/components/hero/HeroTrustStrip";

/**
 * Single Unified Mendly Hero Section
 * Rich Deep Pine (#12352A) canvas with subtle tonal sage dot-grid texture,
 * paired cleanly with the bespoke tactile matte-clay 3D sculpture in Mendly's
 * exact brand palette (Warm Cream, Sage, Deep Pine, and Marigold).
 * Zero floating UI cards, zero badges, zero multi-band clutter.
 */
export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer) return;

    let rafId = 0;
    let targetPx = 0;
    let targetPy = 0;
    let currentPx = 0;
    let currentPy = 0;

    const tick = () => {
      currentPx += (targetPx - currentPx) * 0.08;
      currentPy += (targetPy - currentPy) * 0.08;
      el.style.setProperty("--hero-px", currentPx.toFixed(4));
      el.style.setProperty("--hero-py", currentPy.toFixed(4));
      if (
        Math.abs(targetPx - currentPx) > 0.002 ||
        Math.abs(targetPy - currentPy) > 0.002
      ) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      if (rect.height <= 0) return;
      targetPx = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width - 0.5) * 2));
      targetPy = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height - 0.5) * 2));
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    const onPointerLeave = () => {
      targetPx = 0;
      targetPy = 0;
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    el.addEventListener("pointermove", onPointerMove, { passive: true });
    el.addEventListener("pointerleave", onPointerLeave, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      el.removeEventListener("pointermove", onPointerMove);
      el.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Mendly introduction"
      className="relative isolate flex min-h-[100svh] w-full flex-col overflow-clip bg-[#12352A] text-[#FAF7F0]"
    >
      {/* Subtle tonal sage dot-grid pattern inspired by reference aesthetic */}
      <div
        aria-hidden="true"
        className="hero-dark-dots pointer-events-none absolute inset-0 -z-20 opacity-85"
      />

      {/* Soft radial Forest Green depth glow behind the tactile 3D sculpture */}
      <div
        aria-hidden="true"
        className="hero-glow-enter pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div
          className="hero-glow-breath absolute right-[-6%] top-1/2 h-[38rem] w-[38rem] -translate-y-1/2 rounded-full lg:h-[44rem] lg:w-[44rem]"
          style={{
            background:
              "radial-gradient(circle, rgba(31,77,58,0.65) 0%, rgba(18,53,42,0) 70%)",
          }}
        />
        <div
          className="absolute left-[-8%] top-[-10%] h-[30rem] w-[30rem] rounded-full opacity-55"
          style={{
            background:
              "radial-gradient(circle, rgba(31,77,58,0.5) 0%, rgba(18,53,42,0) 72%)",
          }}
        />
      </div>

      {/* Main Hero Content — aligned identically to Navbar via .site-container */}
      <div className="flex flex-1 items-center">
        <div className="site-container grid items-center gap-y-10 py-12 sm:py-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-x-16 lg:py-16">
          {/* Left: Editorial Copy & CTAs — flush to container left edge */}
          <div className="flex flex-col items-start justify-self-start text-left">
            <h1
              className="hero-fade-up-1 max-w-[680px] font-serif font-semibold tracking-[-0.024em] text-[#FAF7F0]"
              style={{
                fontSize: "clamp(2.35rem, 4.2vw, 3.85rem)",
                lineHeight: 1.08,
                textWrap: "balance",
              }}
            >
              We find your biggest bottleneck and{" "}
              <em className="font-serif font-normal italic text-[#F2B84B]">
                mend it
              </em>{" "}
              with AI.
            </h1>

            <p className="hero-fade-up-2 mt-6 max-w-[540px] text-[16px] leading-[1.62] text-[#E4F0E7]/82 sm:text-[17.5px]">
              We find where time, leads, or follow-through are leaking—and build
              the right AI, automation, or software fix.
            </p>

            <div className="hero-fade-up-3 mt-9 flex flex-wrap items-center gap-3.5 sm:gap-4">
              <Link
                href={PRIMARY_CTA.href}
                className="group inline-flex min-h-[48px] whitespace-nowrap shrink-0 items-center gap-2.5 rounded-lg bg-[#F2B84B] px-6 py-3 text-sm font-semibold text-[#12352A] shadow-[0_12px_28px_-10px_rgba(242,184,75,0.38)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#f5c465] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B84B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#12352A]"
              >
                {PRIMARY_CTA.label}
                <ArrowRight className="h-4 w-4 text-[#12352A] transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>

              <Link
                href={SECONDARY_CTA.href}
                className="inline-flex min-h-[48px] whitespace-nowrap shrink-0 items-center gap-2 rounded-lg border border-[#E4F0E7]/25 bg-[#1F4D3A]/40 px-6 py-3 text-sm font-semibold text-[#FAF7F0] backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E4F0E7]/45 hover:bg-[#1F4D3A]/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E4F0E7]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#12352A]"
              >
                {SECONDARY_CTA.label}
              </Link>
            </div>
          </div>

          {/* Right: Trimmed Transparent 3D Clay Illustration — visible right edge flush with container */}
          <div className="flex w-full items-center justify-center lg:justify-end lg:justify-self-end">
            <Image
              src="/images/hero-clay-trimmed.png"
              alt="Clay-style chart illustration with a golden ball, representing finding and fixing business bottlenecks with AI"
              width={571}
              height={547}
              priority
              quality={90}
              sizes="(max-width: 768px) 90vw, 540px"
              className="pointer-events-none h-auto w-full max-w-[460px] select-none object-contain drop-shadow-[0_24px_34px_rgba(3,18,12,0.46)] lg:max-w-[520px]"
            />
          </div>
        </div>
      </div>

      {/* Transparent seamless strip anchored at bottom of hero */}
      <HeroTrustStrip />
    </section>
  );
}
