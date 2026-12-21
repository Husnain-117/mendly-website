"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { AUDIENCES, CORE_SERVICES, DIFFERENTIATORS } from "@/data/mendly";

/* 8 Services as an Auto-Sliding Carousel */
export function AboutServicesCarousel() {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduced || paused) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % CORE_SERVICES.length);
    }, 3400);
    return () => clearInterval(timer);
  }, [reduced, paused]);

  const visibleIndices = [
    index,
    (index + 1) % CORE_SERVICES.length,
    (index + 2) % CORE_SERVICES.length,
  ];

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="grid gap-6 md:grid-cols-3">
        {visibleIndices.map((srvIdx, pos) => {
          const srv = CORE_SERVICES[srvIdx];
          return (
            <motion.div
              key={`${srv.slug}-${index}`}
              initial={reduced ? false : { opacity: 0.85, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.35,
                delay: reduced ? 0 : pos * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex flex-col justify-between rounded-2xl border border-hero-mint/20 bg-hero-forest/55 p-6 text-hero-cream"
            >
              <div>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold tracking-wider text-mendly-gold">
                    {srv.number}
                  </span>
                  <span className="rounded bg-hero-pine px-2.5 py-0.5 text-[11px] font-medium text-hero-mint">
                    {srv.category}
                  </span>
                </div>
                <h3 className="mt-3 font-serif text-xl font-bold text-white">
                  {srv.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-hero-mint/80">
                  {srv.shortDesc}
                </p>
              </div>

              <Link
                href={`/services/${srv.slug}`}
                className="group mt-5 inline-flex items-center gap-1.5 border-t border-hero-mint/15 pt-4 text-xs font-bold text-mendly-gold hover:underline"
              >
                <span>View Service</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-8 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {CORE_SERVICES.map((s, i) => (
            <button
              key={s.slug}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show service ${s.number}`}
              className={`h-2 rounded-full transition-all duration-200 ${
                i === index ? "w-7 bg-mendly-gold" : "w-2 bg-hero-mint/30"
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() =>
              setIndex((p) => (p - 1 + CORE_SERVICES.length) % CORE_SERVICES.length)
            }
            aria-label="Previous service"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-hero-mint/25 text-hero-cream transition hover:border-mendly-gold hover:text-mendly-gold"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setIndex((p) => (p + 1) % CORE_SERVICES.length)}
            aria-label="Next service"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-hero-mint/25 text-hero-cream transition hover:border-mendly-gold hover:text-mendly-gold"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

/* Audiences as Interactive Tabs */
export function AboutAudienceTabs() {
  const reduced = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);
  const active = AUDIENCES[activeIdx];

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {AUDIENCES.map((a, idx) => {
          const isActive = idx === activeIdx;
          return (
            <button
              key={a.role}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`relative rounded-xl border px-4 py-2.5 text-xs font-semibold transition-colors sm:text-sm ${
                isActive
                  ? "border-hero-pine text-hero-cream"
                  : "border-mendly-green/15 bg-hero-cream text-mendly-green hover:border-mendly-gold"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="about-audience-tab"
                  transition={{ type: "spring", stiffness: 320, damping: 28 }}
                  className="absolute inset-0 rounded-xl bg-hero-pine"
                />
              )}
              <span className="relative z-10">{a.role}</span>
            </button>
          );
        })}
      </div>

      <motion.div
        key={active.role}
        initial={reduced ? false : { opacity: 0.85, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="mt-8 grid gap-6 rounded-3xl border border-mendly-green/15 bg-hero-cream p-7 sm:p-10 lg:grid-cols-3"
      >
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-mendly-gold">
            Audience 0{activeIdx + 1}
          </span>
          <h3 className="mt-2 font-serif text-2xl font-bold text-mendly-green">
            {active.role}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-mendly-muted">
            <strong className="text-mendly-ink">Bottleneck:</strong>{" "}
            {active.pain}
          </p>
        </div>

        <div className="rounded-2xl bg-mendly-mint p-5">
          <p className="text-xs font-bold uppercase tracking-wider text-mendly-green">
            How Mendly Fits
          </p>
          <p className="mt-2 text-sm leading-relaxed text-mendly-ink">
            {active.fit}
          </p>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-mendly-muted">
            Supporting Tools
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {active.tools.map((tool, i) => (
              <motion.span
                key={tool}
                initial={reduced ? false : { opacity: 0.8, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: reduced ? 0 : i * 0.06 }}
                className="rounded-lg border border-mendly-green/15 bg-white px-3 py-1.5 text-xs font-semibold text-mendly-green shadow-2xs"
              >
                {tool}
              </motion.span>
            ))}
          </div>
          <Link
            href="/who-its-for"
            className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-mendly-green hover:text-mendly-gold"
          >
            Explore Audience Breakdown <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </motion.div>
    </div>
  );
}

/* 5 Principles as a Slider like Home */
export function AboutPrinciplesSlider() {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const timer = setInterval(() => {
      setActive((p) => (p + 1) % DIFFERENTIATORS.length);
    }, 4200);
    return () => clearInterval(timer);
  }, [reduced]);

  const item = DIFFERENTIATORS[active];

  return (
    <div className="mx-auto max-w-3xl text-center">
      <motion.div
        key={item.title}
        initial={reduced ? false : { opacity: 0.85, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="rounded-3xl border border-mendly-green/15 bg-white px-6 py-12 shadow-sm sm:px-12"
      >
        <span className="inline-block rounded-full bg-mendly-mint px-3.5 py-1 text-xs font-bold text-mendly-green">
          Principle 0{active + 1} of 0{DIFFERENTIATORS.length}
        </span>

        <h3 className="mt-6 font-serif text-3xl font-bold text-mendly-green md:text-4xl">
          “{item.title}”
        </h3>

        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-mendly-muted">
          {item.desc}
        </p>
      </motion.div>

      <div className="mt-7 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() =>
            setActive((p) => (p - 1 + DIFFERENTIATORS.length) % DIFFERENTIATORS.length)
          }
          aria-label="Previous principle"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-mendly-green/20 bg-white text-mendly-green transition hover:border-mendly-gold"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2">
          {DIFFERENTIATORS.map((d, idx) => (
            <button
              key={d.title}
              type="button"
              onClick={() => setActive(idx)}
              aria-label={`Principle 0${idx + 1}`}
              className={`h-2 rounded-full transition-all duration-200 ${
                idx === active ? "w-7 bg-mendly-green" : "w-2 bg-mendly-green/25"
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => setActive((p) => (p + 1) % DIFFERENTIATORS.length)}
          aria-label="Next principle"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-mendly-green/20 bg-white text-mendly-green transition hover:border-mendly-gold"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}