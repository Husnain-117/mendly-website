"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { HOW_IT_WORKS_STEPS, PRODUCTS } from "@/data/mendly";
import MotionCard3D from "@/components/motion/MotionCard3D";

function ProductMiniVisual({ index }: { index: number }) {
  const reduced = useReducedMotion();

  if (index === 0) {
    return (
      <div className="flex h-20 items-center justify-between rounded-xl border border-mendly-green/12 bg-hero-cream px-3.5">
        <div className="space-y-1.5">
          <div className="h-2 w-24 rounded-full bg-mendly-green/35" />
          <div className="h-1.5 w-16 rounded-full bg-mendly-gold/65" />
        </div>
        <motion.span
          animate={reduced ? undefined : { scale: [0.94, 1.06, 0.94] }}
          transition={{ duration: 2.5, repeat: Infinity }}
          className="rounded-lg bg-white px-2.5 py-1 text-[10px] font-bold text-mendly-green shadow-2xs"
        >
          Brief Ready
        </motion.span>
      </div>
    );
  }

  if (index === 1) {
    return (
      <div className="flex h-20 flex-col justify-center gap-2 rounded-xl border border-mendly-green/12 bg-hero-cream px-3.5">
        {[1, 0.72].map((w, i) => (
          <div key={i} className="h-2 w-full rounded-full bg-mendly-green/12">
            <motion.div
              style={{ width: `${w * 100}%` }}
              animate={reduced ? undefined : { scaleX: [0.25, 1, 0.25] }}
              transition={{ duration: 2.8, delay: i * 0.35, repeat: Infinity }}
              className="h-full origin-left rounded-full bg-mendly-green/70"
            />
          </div>
        ))}
      </div>
    );
  }

  if (index === 2) {
    return (
      <div className="flex h-20 flex-col justify-center gap-2 rounded-xl border border-mendly-green/12 bg-hero-cream px-3.5">
        <div className="flex justify-between text-[10px] font-bold text-mendly-green">
          <span>Scorecard Fit</span>
          <span className="text-mendly-gold">Prioritized</span>
        </div>
        <div className="h-2 w-full rounded-full bg-mendly-green/12">
          <motion.div
            animate={reduced ? undefined : { scaleX: [0.3, 0.9, 0.3] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="h-full w-full origin-left rounded-full bg-mendly-gold"
          />
        </div>
      </div>
    );
  }

  if (index === 3) {
    return (
      <div className="grid h-20 grid-cols-3 items-center gap-2 rounded-xl border border-mendly-green/12 bg-hero-cream px-3">
        {["Batch A", "Batch B", "Batch C"].map((b, i) => (
          <motion.div
            key={b}
            animate={reduced ? undefined : { y: [0, -3, 0], opacity: [0.65, 1, 0.65] }}
            transition={{ duration: 2.4, delay: i * 0.35, repeat: Infinity }}
            className="rounded-lg bg-white py-2 text-center text-[10px] font-bold text-mendly-green shadow-2xs"
          >
            {b}
          </motion.div>
        ))}
      </div>
    );
  }

  if (index === 4) {
    return (
      <div className="flex h-20 items-center justify-between gap-2 rounded-xl border border-mendly-green/12 bg-hero-cream px-3.5">
        {["Sent", "Reply", "Follow-up"].map((s, i) => (
          <motion.span
            key={s}
            animate={reduced ? undefined : { scale: [0.95, 1.06, 0.95] }}
            transition={{ duration: 2.4, delay: i * 0.4, repeat: Infinity }}
            className={`rounded-md px-2.5 py-1 text-[10px] font-bold ${
              i === 2
                ? "bg-hero-pine text-mendly-gold"
                : "bg-white text-mendly-green"
            }`}
          >
            {s}
          </motion.span>
        ))}
      </div>
    );
  }

  return (
    <div className="flex h-20 items-end justify-between gap-2 rounded-xl border border-mendly-green/12 bg-hero-cream px-4 py-3">
      {[0.45, 0.7, 0.55, 0.95].map((h, i) => (
        <motion.div
          key={i}
          style={{ height: `${h * 100}%` }}
          animate={reduced ? undefined : { scaleY: [0.45, 1, 0.45] }}
          transition={{ duration: 2.5, delay: i * 0.25, repeat: Infinity }}
          className={`w-full origin-bottom rounded-t ${
            i === 3 ? "bg-mendly-gold" : "bg-mendly-green/75"
          }`}
        />
      ))}
    </div>
  );
}

export function AboutProductsBento() {
  const reduced = useReducedMotion();

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {PRODUCTS.map((p, idx) => (
        <motion.div
          key={p.id}
          initial={reduced ? false : { opacity: 0.92, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{
            duration: 0.45,
            delay: reduced ? 0 : idx * 0.05,
            ease: [0.16, 1, 0.3, 1],
          }}
          className={`h-full ${idx === 0 || idx === 5 ? "lg:col-span-2" : ""}`}
        >
          <MotionCard3D className="h-full bg-white p-6">
            <div className="flex h-full flex-col justify-between gap-5">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-md bg-mendly-mint px-2.5 py-1 text-xs font-semibold text-mendly-green">
                    {p.tag}
                  </span>
                  <span className="text-xs font-bold text-mendly-gold">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="mt-3 font-serif text-xl font-bold text-mendly-green">
                  {p.name}
                </h3>
                <p className="mt-2 text-sm text-mendly-muted">{p.shortDesc}</p>

                <ul className="mt-4 space-y-1.5">
                  {p.outcomes.map((o) => (
                    <li
                      key={o}
                      className="flex items-start gap-2 text-xs text-mendly-ink"
                    >
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-mendly-green" />
                      <span>{o}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <ProductMiniVisual index={idx} />
                <Link
                  href="/products"
                  className="group mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-mendly-green hover:text-mendly-gold"
                >
                  Explore Products
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </MotionCard3D>
        </motion.div>
      ))}
    </div>
  );
}

export function AboutStepsTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    const line = lineRef.current;
    if (!container || !line) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        line,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top 80%",
            end: "bottom 55%",
            scrub: 0.6,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef}>
      <div
        aria-hidden="true"
        className="relative mb-6 hidden h-1 w-full rounded-full bg-mendly-green/15 lg:block"
      >
        <div
          ref={lineRef}
          className="h-full w-full origin-left rounded-full bg-mendly-gold"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
        {HOW_IT_WORKS_STEPS.map((s, idx) => {
          const isActive = activeIdx === idx;
          return (
            <button
              key={s.step}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`flex flex-col justify-between rounded-2xl border p-5 text-left transition-all duration-200 ${
                isActive
                  ? "border-mendly-gold bg-hero-pine text-hero-cream shadow-lg"
                  : "border-mendly-green/15 bg-white text-mendly-green hover:border-mendly-gold/60"
              }`}
            >
              <div>
                <span className="font-serif text-2xl font-bold text-mendly-gold">
                  {s.step}
                </span>
                <h3
                  className={`mt-2 font-serif text-lg font-bold ${
                    isActive ? "text-white" : "text-mendly-green"
                  }`}
                >
                  {s.title}
                </h3>
                <p
                  className={`mt-2 text-xs leading-relaxed ${
                    isActive ? "text-hero-mint/85" : "text-mendly-muted"
                  }`}
                >
                  {s.desc}
                </p>
              </div>
              <span
                className={`mt-4 inline-block rounded px-2 py-0.5 text-[10px] font-semibold ${
                  isActive
                    ? "bg-hero-forest text-mendly-gold"
                    : "bg-mendly-mint text-mendly-green"
                }`}
              >
                {s.tool}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}