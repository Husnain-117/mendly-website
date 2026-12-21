"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";

const STICKY_BASE_OFFSET_PX = 24;
const STICKY_STEP_PX = 18;
const DEFAULT_NAV_HEIGHT_PX = 68;

function StackedCardItem({
  children,
  index,
  total,
  progress,
  stickyEnabled,
  navHeight,
  onMeasureHeight,
}: {
  children: React.ReactNode;
  index: number;
  total: number;
  progress: MotionValue<number>;
  stickyEnabled: boolean;
  navHeight: number;
  onMeasureHeight?: (height: number) => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isLast = index === total - 1;

  const rangeStart = total <= 1 ? 0 : isLast ? 0.8 : index / (total - 1);
  const targetScale = isLast ? 0.98 : 0.95;
  const levelsAbove = total - 1 - index;
  const targetDim = isLast ? 0.04 : Math.min(0.24, levelsAbove * 0.05);

  const scale = useTransform(progress, [rangeStart, 1], [1, targetScale]);
  const dimOpacity = useTransform(progress, [rangeStart, 1], [0, targetDim]);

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

  return (
    <div
      className={stickyEnabled && total > 1 ? "sticky" : "relative"}
      style={{
        top: stickyEnabled && total > 1 ? stickyTop : undefined,
        zIndex: index + 1,
      }}
    >
      <motion.div
        ref={cardRef}
        style={{
          transformOrigin: "top center",
          scale: stickyEnabled && total > 1 ? scale : 1,
        }}
        className="relative rounded-2xl border border-[#133428]/14 border-l-4 border-l-[#E0A93B] bg-white p-6 shadow-[0_14px_36px_rgba(19,52,40,0.08)] will-change-transform lg:p-8"
      >
        <motion.div
          aria-hidden="true"
          style={{ opacity: stickyEnabled && total > 1 ? dimOpacity : 0 }}
          className="pointer-events-none absolute inset-0 rounded-2xl bg-[#133428]"
        />
        <div className="relative z-10">{children}</div>
      </motion.div>
    </div>
  );
}

export default function StackedCards({
  children,
}: {
  children: React.ReactNode;
}) {
  const stackRef = useRef<HTMLDivElement>(null);
  const [navHeight, setNavHeight] = useState(DEFAULT_NAV_HEIGHT_PX);
  const [maxCardHeight, setMaxCardHeight] = useState(300);
  const [stickyEnabled, setStickyEnabled] = useState(false);

  const items = React.Children.toArray(children);

  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    const update = () => {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      const isDesktop = window.innerWidth >= 1024;
      const headerEl = document.querySelector("header");
      const measuredNav = headerEl
        ? Math.ceil(headerEl.getBoundingClientRect().height)
        : DEFAULT_NAV_HEIGHT_PX;
      setNavHeight(measuredNav);

      const available =
        window.innerHeight - measuredNav - STICKY_BASE_OFFSET_PX - 28;
      setStickyEnabled(!reduced && isDesktop && maxCardHeight <= available);
    };

    const raf = requestAnimationFrame(update);
    window.addEventListener("resize", update, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", update);
    };
  }, [maxCardHeight]);

  return (
    <div
      ref={stackRef}
      className="mx-auto flex max-w-6xl flex-col gap-8 pb-12"
      style={{ "--nav-height": `${navHeight}px` } as React.CSSProperties}
    >
      {items.map((child, idx) => (
        <StackedCardItem
          key={idx}
          index={idx}
          total={items.length}
          progress={scrollYProgress}
          stickyEnabled={stickyEnabled}
          navHeight={navHeight}
          onMeasureHeight={
            idx === 0
              ? (h) => setMaxCardHeight((p) => (h > p ? Math.ceil(h) : p))
              : undefined
          }
        >
          {child}
        </StackedCardItem>
      ))}
    </div>
  );
}