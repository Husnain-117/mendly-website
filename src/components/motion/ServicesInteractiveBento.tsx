"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { CORE_SERVICES } from "@/data/mendly";
import MotionCard3D from "@/components/motion/MotionCard3D";

const TABS = [
  { id: "all", label: "All 8 Services" },
  { id: "research", label: "Research & Scoring (01–04)" },
  { id: "execution", label: "Messaging & CRM (05–08)" },
] as const;

type TabId = (typeof TABS)[number]["id"];

export default function ServicesInteractiveBento() {
  const [activeTab, setActiveTab] = useState<TabId>("all");

  const filtered = CORE_SERVICES.filter((srv, idx) => {
    if (activeTab === "research") return idx < 4;
    if (activeTab === "execution") return idx >= 4;
    return true;
  });

  return (
    <div>
      {/* Interactive Tab Bar */}
      <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
        <div className="inline-flex flex-wrap gap-2 rounded-2xl border border-[#133428]/12 bg-white p-1.5">
          {TABS.map((t) => {
            const isActive = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className={`relative rounded-xl px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  isActive
                    ? "text-[#F8F5EE]"
                    : "text-[#133428]/75 hover:text-[#133428]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="services-tab-pill"
                    transition={{ type: "spring", stiffness: 320, damping: 28 }}
                    className="absolute inset-0 rounded-xl bg-[#133428]"
                  />
                )}
                <span className="relative z-10">{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Asymmetric Bento Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((srv, idx) => {
          const isFeatured =
            activeTab === "all" && (idx === 0 || idx === 7);

          return (
            <MotionCard3D
              key={srv.slug}
              className={`bg-white p-7 ${
                isFeatured ? "lg:col-span-2" : "lg:col-span-1"
              }`}
            >
              <div className="flex h-full flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold tracking-wider text-[#E0A93B]">
                      SERVICE {srv.number}
                    </span>
                    <span className="rounded-full bg-[#E5F0EB] px-2.5 py-0.5 text-[11px] font-semibold text-[#133428]">
                      {srv.category}
                    </span>
                  </div>

                  <h3 className="mt-3 font-serif text-2xl font-bold text-[#133428]">
                    {srv.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-mendly-muted">
                    {srv.shortDesc}
                  </p>

                  {isFeatured && (
                    <div className="mt-4 grid gap-2 border-t border-[#133428]/10 pt-4 sm:grid-cols-2">
                      {srv.deliverables.map((d) => (
                        <p
                          key={d}
                          className="flex items-center gap-1.5 text-xs font-medium text-[#133428]"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#E0A93B]" />
                          <span>{d}</span>
                        </p>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#133428]/10 pt-4">
                  <span className="text-xs text-mendly-muted">
                    {srv.deliverables.length} Deliverables
                  </span>
                  <Link
                    href={`/services/${srv.slug}`}
                    className="group inline-flex items-center gap-1.5 text-xs font-bold text-[#133428] hover:text-[#E0A93B]"
                  >
                    View Details
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </MotionCard3D>
          );
        })}
      </div>
    </div>
  );
}