"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import MagneticButton from "@/components/motion/MagneticButton";
import SeamlessMarquee from "@/components/motion/SeamlessMarquee";

interface MotionHeroProps {
  badge: string;
  titleWords: string[];
  highlightWords: string[];
  subtitle: string;
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  marqueeItems?: string[];
  imageSrc?: string;
  imageAlt?: string;
}

export default function MotionHero({
  badge,
  titleWords,
  highlightWords,
  subtitle,
  primaryCta,
  secondaryCta,
  marqueeItems,
  imageSrc = "/images/hero-clay-trimmed.png",
  imageAlt = "Mendly 3D illustration",
}: MotionHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || reduced) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 18;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 14;
      setTilt({ x, y });
    };

    const onLeave = () => setTilt({ x: 0, y: 0 });

    el.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerleave", onLeave, { passive: true });
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [reduced]);

  const highlightSet = new Set(highlightWords.map((w) => w.toLowerCase()));

  return (
    <section
      ref={sectionRef}
      className="relative isolate flex w-full flex-col overflow-x-clip bg-[#133428] text-[#F8F5EE]"
    >
      {/* Moving dot grid + soft breathing forest glow */}
      <div
        aria-hidden="true"
        className="hero-dark-dots pointer-events-none absolute inset-0 -z-20 opacity-85"
      />
      <div
        aria-hidden="true"
        className="hero-glow-enter pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div
          className="hero-glow-breath absolute right-[-6%] top-1/2 h-112 w-md -translate-y-1/2 rounded-full lg:h-136 lg:w-136"
          style={{
            background:
              "radial-gradient(circle, rgba(31,77,58,0.68) 0%, rgba(19,52,40,0) 70%)",
          }}
        />
        <div
          className="absolute left-[-8%] top-[-15%] h-88 w-88 rounded-full opacity-55"
          style={{
            background:
              "radial-gradient(circle, rgba(224,169,59,0.16) 0%, rgba(19,52,40,0) 70%)",
          }}
        />
      </div>

      <div className="site-container grid flex-1 items-center gap-10 py-14 sm:py-16 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-12 lg:py-20">
        <div className="flex flex-col items-start text-left">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#E0A93B]">
            {badge}
          </p>

          <h1
            className="mt-4 max-w-165 font-serif font-semibold tracking-[-0.02em] text-[#F8F5EE]"
            style={{
              fontSize: "clamp(2.15rem, 3.8vw, 3.5rem)",
              lineHeight: 1.14,
            }}
          >
            {titleWords.map((word, idx) => {
              const clean = word.replace(/[.,!?]/g, "").toLowerCase();
              const isHighlight = highlightSet.has(clean);

              return (
                <motion.span
                  key={`${word}-${idx}`}
                  initial={reduced ? false : { opacity: 0.9, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.4,
                    delay: reduced ? 0 : idx * 0.045,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="mr-[0.26em] inline-block"
                >
                  {isHighlight ? (
                    <em className="relative inline-block font-serif font-normal italic text-[#E0A93B]">
                      {word}
                      <motion.span
                        aria-hidden="true"
                        initial={reduced ? { scaleX: 1 } : { scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{
                          duration: 0.55,
                          delay: reduced ? 0 : 0.35 + idx * 0.04,
                          ease: "easeOut",
                        }}
                        className="absolute -bottom-1 left-0 right-0 h-0.75 origin-left rounded-full bg-[#E0A93B]"
                      />
                    </em>
                  ) : (
                    word
                  )}
                </motion.span>
              );
            })}
          </h1>

          <motion.p
            initial={reduced ? false : { opacity: 0.9, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="mt-6 max-w-135 text-base leading-relaxed text-[#E5F0EB]/85 sm:text-lg"
          >
            {subtitle}
          </motion.p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <MagneticButton href={primaryCta.href} variant="gold">
              {primaryCta.label}
            </MagneticButton>
            {secondaryCta && (
              <MagneticButton
                href={secondaryCta.href}
                variant="outline-light"
                showArrow={false}
              >
                {secondaryCta.label}
              </MagneticButton>
            )}
          </div>
        </div>

        {/* 3D Clay Visual with float + desktop pointer follow */}
        <div className="flex items-center justify-center lg:justify-end">
          <div
            style={{
              transform: reduced
                ? undefined
                : `translate3d(${tilt.x}px, ${tilt.y}px, 0)`,
            }}
            className="transition-transform duration-300 ease-out"
          >
            <Image
              src={imageSrc}
              alt={imageAlt}
              width={571}
              height={547}
              priority
              className="hero-artifact-float pointer-events-none h-auto w-full max-w-72 select-none object-contain drop-shadow-[0_24px_34px_rgba(3,18,12,0.46)] lg:max-w-105"
            />
          </div>
        </div>
      </div>

      {marqueeItems && marqueeItems.length > 0 && (
        <SeamlessMarquee items={marqueeItems} dark />
      )}
    </section>
  );
}