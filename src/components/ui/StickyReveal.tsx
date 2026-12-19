"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

/**
 * ============================================================================
 * DEFAULT CURTAIN REVEAL SETTINGS — Adjust strength of the scroll transition
 * ============================================================================
 */
export const STICKY_REVEAL_DEFAULTS = {
  radiusDesktopPx: 32, // Top corner radius on incoming curtain (>= 768px)
  radiusMobilePx: 24, // Top corner radius on incoming curtain (< 768px)
  shadowStrength: 0.25, // Opacity of soft upward curtain shadow
  scaleTo: 0.94, // Pinned section scale when fully covered
  translateYPercent: -6, // Pinned section upward parallax (%) when covered
  opacityTo: 0.55, // Pinned section opacity when covered
  dimTo: 0.35, // Dark green overlay opacity on desktop/tablet
  mobileDimTo: 0.2, // Lighter overlay opacity on mobile (< 768px)
  springStiffness: 120, // Smooth scroll follow stiffness
  springDamping: 30, // Smooth scroll follow damping
  disabledOnMobile: false, // Set true to disable pinning completely under 768px
  incomingBackground: "#f7f5ee", // Solid opaque background matching Mendly cream
} as const;

export interface StickyRevealProps {
  /** Upper section that stays pinned in place while covered */
  pinned: React.ReactNode;
  /** Lower section that slides smoothly upward over the pinned section */
  incoming: React.ReactNode;
  /** Desktop top border radius in px (default 32) */
  radius?: number;
  /** Mobile top border radius in px (default 24) */
  mobileRadius?: number;
  /** Upward shadow alpha 0..1 (default 0.25) */
  shadowStrength?: number;
  /** Final scale of the pinned section when fully covered (default 0.94) */
  scaleTo?: number;
  /** Final dark-green dim overlay alpha on desktop/tablet (default 0.35) */
  dimTo?: number;
  /** Solid opaque background color for the rising incoming curtain */
  incomingBg?: string;
  /** Optional flag to disable pinning below 768px */
  disabledOnMobile?: boolean;
}

/**
 * Reusable Sticky Curtain Reveal wrapper.
 *
 * Uses NO overflow:hidden ancestors so both this pinned hero AND any sticky
 * stacking cards inside the incoming section work natively with CSS sticky.
 */
export default function StickyReveal({
  pinned,
  incoming,
  radius = STICKY_REVEAL_DEFAULTS.radiusDesktopPx,
  mobileRadius = STICKY_REVEAL_DEFAULTS.radiusMobilePx,
  shadowStrength = STICKY_REVEAL_DEFAULTS.shadowStrength,
  scaleTo = STICKY_REVEAL_DEFAULTS.scaleTo,
  dimTo = STICKY_REVEAL_DEFAULTS.dimTo,
  incomingBg = STICKY_REVEAL_DEFAULTS.incomingBackground,
  disabledOnMobile = STICKY_REVEAL_DEFAULTS.disabledOnMobile,
}: StickyRevealProps) {
  const incomingRef = useRef<HTMLDivElement>(null);
  const pinnedContentRef = useRef<HTMLDivElement>(null);

  const [isMobile, setIsMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [fitsViewport, setFitsViewport] = useState(true);

  useEffect(() => {
    const check = () => {
      const mobile = window.innerWidth < 768;
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      setIsMobile(mobile);
      setReducedMotion(reduced);

      // Only pin when the pinned content fits within one viewport height
      if (pinnedContentRef.current) {
        const contentH = pinnedContentRef.current.scrollHeight;
        setFitsViewport(contentH <= window.innerHeight + 6);
      }
    };

    const raf = requestAnimationFrame(check);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    window.addEventListener("resize", check, { passive: true });
    mq.addEventListener("change", check);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", check);
      mq.removeEventListener("change", check);
    };
  }, []);

  // Track exact 1-viewport reveal distance: 0 when incoming top enters viewport bottom,
  // 1 when incoming top reaches viewport top (pinned section 100% covered).
  const { scrollYProgress } = useScroll({
    target: incomingRef,
    offset: ["start end", "start start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: STICKY_REVEAL_DEFAULTS.springStiffness,
    damping: STICKY_REVEAL_DEFAULTS.springDamping,
    restDelta: 0.001,
  });

  const scale = useTransform(smoothProgress, [0, 1], [1, scaleTo]);
  const translateY = useTransform(
    smoothProgress,
    [0, 1],
    ["0vh", `${STICKY_REVEAL_DEFAULTS.translateYPercent}vh`]
  );
  const contentOpacity = useTransform(
    smoothProgress,
    [0, 1],
    [1, STICKY_REVEAL_DEFAULTS.opacityTo]
  );
  const dimOpacity = useTransform(
    smoothProgress,
    [0, 1],
    [0, isMobile ? STICKY_REVEAL_DEFAULTS.mobileDimTo : dimTo]
  );

  const canPin = !reducedMotion && fitsViewport && !(disabledOnMobile && isMobile);

  return (
    <div className="relative">
      {/* Pinned Upper Section (Hero) */}
      <div
        className={
          canPin
            ? "sticky top-0 z-0 h-[100svh] overflow-clip bg-[#12352A]"
            : "relative z-0 bg-[#12352A]"
        }
      >
        <motion.div
          ref={pinnedContentRef}
          style={
            canPin
              ? {
                  transformOrigin: "center top",
                  scale: isMobile ? 1 : scale,
                  y: isMobile ? "0vh" : translateY,
                  opacity: isMobile ? 1 : contentOpacity,
                }
              : undefined
          }
          className="h-full w-full will-change-transform"
        >
          {pinned}
        </motion.div>

        {/* Soft dark-green curtain overlay as incoming section rises */}
        {canPin && (
          <motion.div
            aria-hidden="true"
            style={{ opacity: dimOpacity }}
            className="pointer-events-none absolute inset-0 z-30 bg-[#0A1E16]"
          />
        )}
      </div>

      {/* Incoming Rising Curtain Section (Problems We Solve) */}
      <div
        ref={incomingRef}
        className="relative z-10 rounded-t-[var(--reveal-radius-mobile)] md:rounded-t-[var(--reveal-radius-desktop)]"
        style={
          {
            backgroundColor: incomingBg,
            boxShadow: `0 -24px 60px rgba(10, 30, 22, ${shadowStrength})`,
            "--reveal-radius-desktop": `${radius}px`,
            "--reveal-radius-mobile": `${mobileRadius}px`,
          } as React.CSSProperties
        }
      >
        {incoming}
      </div>
    </div>
  );
}
