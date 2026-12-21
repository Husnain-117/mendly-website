"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export interface FAQItem {
  q: string;
  a: string;
}

export default function AnimatedFAQ({ items }: { items: FAQItem[] }) {
  const reduced = useReducedMotion();
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div
            key={item.q}
            className={`rounded-2xl border transition-colors duration-200 ${
              isOpen
                ? "border-mendly-gold/60 bg-white shadow-sm"
                : "border-mendly-green/15 bg-white/80 hover:border-mendly-green/35"
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
            >
              <span className="font-serif text-lg font-bold text-mendly-green">
                {item.q}
              </span>
              <motion.span
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: reduced ? 0 : 0.25 }}
                className="shrink-0 text-mendly-gold"
              >
                <ChevronDown className="h-5 w-5" />
              </motion.span>
            </button>

            {isOpen && (
              <motion.div
                initial={reduced ? false : { opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22 }}
                className="border-t border-mendly-green/10 px-6 pb-5 pt-3 text-sm leading-relaxed text-mendly-muted"
              >
                {item.a}
              </motion.div>
            )}
          </div>
        );
      })}
    </div>
  );
}