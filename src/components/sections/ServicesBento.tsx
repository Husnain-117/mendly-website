"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { CORE_SERVICES } from "@/data/mendly";
import ServiceCard from "./services/ServiceCard";

export default function ServicesBento() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });
  const [reducedMotion, setReducedMotion] = useState(false);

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

  return (
    <section
      id="services"
      aria-labelledby="services-bento-heading"
      className="relative bg-[#F8F5EE] py-24 lg:py-28"
    >
      {/* Subtle 6% dot grid & soft sage-mint radial glow */}
      <div
        aria-hidden="true"
        className="hero-dot-matrix pointer-events-none absolute inset-0 opacity-45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-clip"
      >
        <div
          className="absolute left-1/2 top-1/2 h-[38rem] w-[62rem] max-w-[96vw] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(169,201,177,0.28) 0%, rgba(230,239,234,0.14) 48%, rgba(248,245,238,0) 76%)",
          }}
        />
      </div>

      <div ref={sectionRef} className="site-container relative z-10">
        {/* Centered Heading Block (exact existing copy) */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          animate={inView || reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mx-auto max-w-[860px] text-center"
        >
          <p className="text-xs font-bold uppercase tracking-widest text-mendly-gold">
            Workflow & Operations Support
          </p>
          <h2
            id="services-bento-heading"
            className="mt-3 font-serif text-3xl font-bold text-mendly-green md:text-4xl lg:text-[42px]"
          >
            How Mendly supports daily prospecting & conversion
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-[16px] leading-[1.6] text-mendly-muted lg:text-[17px]">
            Serving teams across Saudi Arabia, UAE, the wider Middle East, and
            the UK, our 8 services connect research, CRM pipelines, booking
            calendars, and conversation intelligence.
          </p>
        </motion.div>

        {/* 4-column Bento Grid (xl: 4 cols; md: 2 cols; mobile: 1 col) */}
        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4 xl:auto-rows-[minmax(260px,auto)]">
          {CORE_SERVICES.map((srv, idx) => (
            <ServiceCard
              key={srv.slug}
              slug={srv.slug}
              number={srv.number}
              title={srv.title}
              shortDesc={srv.shortDesc}
              index={idx}
              inView={inView}
              reducedMotion={reducedMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
