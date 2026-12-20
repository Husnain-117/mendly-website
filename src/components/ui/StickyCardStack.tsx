"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";

const STICKY_BASE_OFFSET_PX = 24;
const STICKY_STEP_PX = 20;
const DEFAULT_NAV_HEIGHT_PX = 68;

interface StackCardItemProps {
  children: React.ReactNode;
  index: number;
  total: number;
  progress: MotionValue<number>;
  stickyEnabled: boolean;
  navHeight: number;
  showCounter?: boolean;
  onMeasureHeight?: (height: number) => void;
}

function StackCardItem({
  children,
  index,
  total,
  progress,
  stickyEnabled,
  navHeight,
  showCounter = true,
  onMeasureHeight,
}: StackCardItemProps) {
  const cardRef = useRef<HTMLElement>(null);
  const isLast = index === total - 1;

  const rangeStart = total <= 1 ? 0 : isLast ? 0.8 : index / (total - 1);
  const targetScale = isLast ? 0.97 : 0.95;
  const levelsAbove = total - 1 - index;
  const targetDimOpacity = isLast ? 0.06 : Math.min(0.28, levelsAbove * 0.06);

  const scale = useTransform(progress, [rangeStart, 1], [1, targetScale]);
  const dimOpacity = useTransform(
    progress,
    [rangeStart, 1],
    [0, targetDimOpacity]
  );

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
  const displayNum = String(index + 1).padStart(2, "0");
  const totalNum = String(total).padStart(2, "0");

  return (
    <div
      className={stickyEnabled && total > 1 ? "sticky" : "relative"}
      style={{
        top: stickyEnabled && total > 1 ? stickyTop : undefined,
        zIndex: index + 1,
      }}
    >
      <motion.article
        ref={cardRef}
        style={{
          transformOrigin: "top center",
          scale: stickyEnabled && total > 1 ? scale : 1,
        }}
        className="relative flex w-full flex-col justify-between overflow-clip rounded-2xl border border-mendly-green/15 border-l-4 border-l-mendly-gold bg-white p-6 shadow-[0_14px_36px_rgba(20,53,42,0.08)] will-change-transform lg:p-9"
      >
        <motion.div
          aria-hidden="true"
          style={{ opacity: stickyEnabled && total > 1 ? dimOpacity : 0 }}
          className="pointer-events-none absolute inset-0 rounded-2xl bg-hero-pine"
        />

        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-10 left-6 select-none font-serif text-[72px] font-bold leading-none text-mendly-gold/10 lg:bottom-12 lg:left-9 lg:text-[88px]"
        >
          {displayNum}
        </span>

        <div className="relative z-10">{children}</div>

        {showCounter && total > 1 && (
          <div className="relative z-10 mt-6 flex items-center gap-3 border-t border-mendly-green/10 pt-4">
            <span className="text-xs font-semibold tabular-nums text-mendly-muted">
              {displayNum} / {totalNum}
            </span>
            <div aria-hidden="true" className="flex items-center gap-1.5">
              {Array.from({ length: total }).map((_, dotIdx) => (
                <span
                  key={dotIdx}
                  className={
                    dotIdx === index
                      ? "h-1.5 w-1.5 rounded-full bg-mendly-gold"
                      : "h-1.5 w-1.5 rounded-full bg-mendly-green/15"
                  }
                />
              ))}
            </div>
          </div>
        )}
      </motion.article>
    </div>
  );
}

export default function StickyCardStack({
  children,
  showCounter = true,
}: {
  children: React.ReactNode;
  showCounter?: boolean;
}) {
  const stackRef = useRef<HTMLDivElement>(null);
  const [navHeight, setNavHeight] = useState(DEFAULT_NAV_HEIGHT_PX);
  const [maxCardHeight, setMaxCardHeight] = useState(320);
  const [stickyEnabled, setStickyEnabled] = useState(false);

  const items = React.Children.toArray(children);

  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    const updateMode = () => {
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      const isDesktop = window.innerWidth >= 1024;
      const headerEl = document.querySelector("header");
      const measuredNav = headerEl
        ? Math.ceil(headerEl.getBoundingClientRect().height)
        : DEFAULT_NAV_HEIGHT_PX;

      setNavHeight(measuredNav);

      const availableSpace =
        window.innerHeight - measuredNav - STICKY_BASE_OFFSET_PX - 24;
      const canStack =
        !prefersReduced && isDesktop && maxCardHeight <= availableSpace;

      setStickyEnabled(canStack);
    };

    const raf = requestAnimationFrame(updateMode);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    window.addEventListener("resize", updateMode, { passive: true });
    mq.addEventListener("change", updateMode);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", updateMode);
      mq.removeEventListener("change", updateMode);
    };
  }, [maxCardHeight]);

  const handleMeasure = (height: number) => {
    setMaxCardHeight((prev) => (height > prev ? Math.ceil(height) : prev));
  };

  return (
    <div
      ref={stackRef}
      className="mx-auto flex max-w-6xl flex-col gap-10 pb-16"
      style={{ "--nav-height": `${navHeight}px` } as React.CSSProperties}
    >
      {items.map((child, idx) => (
        <StackCardItem
          key={idx}
          index={idx}
          total={items.length}
          progress={scrollYProgress}
          stickyEnabled={stickyEnabled}
          navHeight={navHeight}
          showCounter={showCounter}
          onMeasureHeight={idx === 0 ? handleMeasure : undefined}
        >
          {child}
        </StackCardItem>
      ))}
    </div>
  );
}