"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  Briefcase,
  Handshake,
  MessagesSquare,
  Rocket,
  TrendingUp,
  Users,
} from "lucide-react";
import { AUDIENCES } from "@/data/mendly";
import {
  DesktopAudiencePanel,
  MobileAudienceAccordionItem,
  type AudiencePanelItem,
} from "./who-its-for/AudiencePanel";

/** Autoplay disabled by default; set true to cycle panels every 6s */
const AUTOPLAY = false;
const AUTOPLAY_INTERVAL_MS = 6000;
const HOVER_INTENT_DELAY_MS = 120;

const ROLE_ICON_MAP = {
  Founders: Rocket,
  "Sales Leaders": TrendingUp,
  "Business-Development Teams": Users,
  Agencies: Briefcase,
  Consultants: MessagesSquare,
  "Service Providers": Handshake,
} as const;

export const AUDIENCE_PANELS: AudiencePanelItem[] = AUDIENCES.map((a, idx) => ({
  number: `0${idx + 1}`,
  role: a.role,
  description: a.fit,
  icon: ROLE_ICON_MAP[a.role as keyof typeof ROLE_ICON_MAP] ?? Users,
}));

export default function WhoItsForPanels() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const sectionRef = useRef<HTMLDivElement>(null);
  const hoverTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    const raf = requestAnimationFrame(sync);
    mq.addEventListener("change", sync);
    return () => {
      cancelAnimationFrame(raf);
      mq.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!AUTOPLAY || paused || reducedMotion) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % AUDIENCE_PANELS.length);
    }, AUTOPLAY_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [paused, reducedMotion]);

  const handleHoverStart = (idx: number) => {
    if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    hoverTimerRef.current = setTimeout(() => {
      setActiveIndex(idx);
    }, HOVER_INTENT_DELAY_MS);
  };

  const handleHoverEnd = () => {
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  };

  const handleDesktopKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setActiveIndex((idx + 1) % AUDIENCE_PANELS.length);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setActiveIndex(
        (idx - 1 + AUDIENCE_PANELS.length) % AUDIENCE_PANELS.length
      );
    }
  };

  const handleMobileKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((idx + 1) % AUDIENCE_PANELS.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex(
        (idx - 1 + AUDIENCE_PANELS.length) % AUDIENCE_PANELS.length
      );
    }
  };

  // Smooth CSS grid-template-columns transition: 4fr active, 1fr collapsed
  const desktopColumns = AUDIENCE_PANELS.map((_, idx) =>
    idx === activeIndex ? "4fr" : "1fr"
  ).join(" ");

  return (
    <section
      id="who-its-for"
      aria-labelledby="who-its-for-heading"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="relative overflow-hidden rounded-[24px] bg-[#123628] py-24 text-[#FAF7F0] shadow-[0_-18px_48px_-14px_rgba(10,30,22,0.22)] md:rounded-[32px] lg:py-28"
    >
      {/* Subtle 8% hero dotted grid + soft gold radial glow in top-right corner */}
      <div
        aria-hidden="true"
        className="hero-dark-dots pointer-events-none absolute inset-0 opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 h-[32rem] w-[32rem] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(242,184,75,0.12) 0%, rgba(18,54,40,0) 70%)",
        }}
      />

      <div ref={sectionRef} className="site-container relative z-10">
        {/* Centered Heading Block (exact existing copy) */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          animate={inView || reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mx-auto max-w-[900px] text-center"
        >
          <p className="text-xs font-bold uppercase tracking-widest text-[#F2B84B]">
            Who Mendly Is For
          </p>
          <h2
            id="who-its-for-heading"
            className="mt-3 font-serif text-3xl font-bold text-[#FAF7F0] md:text-4xl lg:text-[42px]"
          >
            Built for teams that win business through real conversations.
          </h2>
        </motion.div>

        {/* Desktop Expanding Horizontal Panels (>= 1024px) */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          animate={inView || reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.12 }}
          className="mt-14 hidden gap-3 lg:grid"
          style={{
            gridTemplateColumns: desktopColumns,
            transition: reducedMotion
              ? "none"
              : "grid-template-columns 700ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          {AUDIENCE_PANELS.map((item, idx) => (
            <DesktopAudiencePanel
              key={item.role}
              item={item}
              index={idx}
              isActive={idx === activeIndex}
              onActivate={() => setActiveIndex(idx)}
              onHoverStart={() => handleHoverStart(idx)}
              onHoverEnd={handleHoverEnd}
              onKeyDown={(e) => handleDesktopKeyDown(e, idx)}
              showAutoplayBar={AUTOPLAY}
              autoplayMs={AUTOPLAY_INTERVAL_MS}
              paused={paused}
              reducedMotion={reducedMotion}
            />
          ))}
        </motion.div>

        {/* Tablet & Mobile Vertical Accordion (< 1024px) */}
        <div className="mt-10 flex flex-col gap-3 lg:hidden">
          {AUDIENCE_PANELS.map((item, idx) => (
            <MobileAudienceAccordionItem
              key={item.role}
              item={item}
              index={idx}
              isActive={idx === activeIndex}
              onActivate={() => setActiveIndex(idx)}
              onKeyDown={(e) => handleMobileKeyDown(e, idx)}
              reducedMotion={reducedMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
