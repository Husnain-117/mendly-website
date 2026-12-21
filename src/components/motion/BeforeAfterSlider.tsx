"use client";

import { useRef, useState } from "react";
import { GripVertical, CheckCircle2, XCircle } from "lucide-react";

const OLD_POINTS = [
  "Scraping huge lists with random job titles",
  "Sending identical cold templates to thousands",
  "Forgetting follow-ups in messy spreadsheets",
  "Zero visibility into which message angles work",
];

const MENDLY_POINTS = [
  "Focused batches of qualified decision-makers",
  "Verified research briefs & problem-discovery drafts",
  "Human review + Sales Tracker follow-up discipline",
  "Insight Reports refining every batch",
];

export default function BeforeAfterSlider() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [split, setSplit] = useState(50);
  const [dragging, setDragging] = useState(false);

  const updateFromClientX = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplit(Math.max(8, Math.min(92, Math.round(pct))));
  };

  return (
    <div className="w-full max-w-full">
      {/* Mobile: Stacked vertically (no slider) */}
      <div className="grid gap-5 md:hidden">
        <div className="rounded-2xl border border-mendly-green/15 bg-white p-6 text-mendly-ink shadow-xs">
          <span className="inline-block rounded-full bg-mendly-mint px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-mendly-green">
            Before • Old Outbound
          </span>
          <h3 className="mt-3 font-serif text-xl font-bold text-mendly-green">
            Generic Cold Volume
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-mendly-muted">
            {OLD_POINTS.map((pt) => (
              <li key={pt} className="flex items-start gap-2.5">
                <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-mendly-muted/70" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-mendly-gold/30 bg-hero-pine p-6 text-hero-cream shadow-md">
          <span className="inline-block rounded-full bg-mendly-gold px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-hero-pine">
            After • Mendly Process
          </span>
          <h3 className="mt-3 font-serif text-xl font-bold text-white">
            Research-First Outbound
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-hero-mint/90">
            {MENDLY_POINTS.map((pt) => (
              <li key={pt} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-mendly-gold" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Desktop / Tablet: Draggable Comparison Slider */}
      <div className="hidden md:block">
        <div
          ref={containerRef}
          onPointerDown={(e) => {
            setDragging(true);
            updateFromClientX(e.clientX);
          }}
          onPointerMove={(e) => {
            if (dragging) updateFromClientX(e.clientX);
          }}
          onPointerUp={() => setDragging(false)}
          onPointerLeave={() => setDragging(false)}
          className="relative min-h-80 w-full max-w-full cursor-ew-resize select-none overflow-hidden rounded-3xl border border-mendly-green/15 shadow-lg"
        >
          {/* Bottom Layer: AFTER (Mendly Process) */}
          <div className="flex min-h-80 w-full justify-end bg-hero-pine p-8 text-hero-cream lg:p-10">
            <div className="w-[46%] text-left">
              <span className="inline-block rounded-full bg-mendly-gold px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-hero-pine">
                After • Mendly Process
              </span>
              <h3 className="mt-3 font-serif text-2xl font-bold text-white">
                Research-First Outbound
              </h3>
              <ul className="mt-5 space-y-3 text-sm text-hero-mint/90">
                {MENDLY_POINTS.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-mendly-gold" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Top Layer: BEFORE (Old Outbound) */}
          <div
            style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
            className="absolute inset-0 flex w-full justify-start bg-white p-8 text-mendly-ink lg:p-10"
          >
            <div className="w-[46%] text-left">
              <span className="inline-block rounded-full bg-mendly-mint px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-mendly-green">
                Before • Old Outbound
              </span>
              <h3 className="mt-3 font-serif text-2xl font-bold text-mendly-green">
                Generic Cold Volume
              </h3>
              <ul className="mt-5 space-y-3 text-sm text-mendly-muted">
                {OLD_POINTS.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-mendly-muted/70" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Gold Vertical Divider & Handle */}
          <div
            aria-hidden="true"
            style={{ left: `${split}%` }}
            className="pointer-events-none absolute inset-y-0 z-20 -translate-x-1/2"
          >
            <div className="h-full w-0.75 bg-mendly-gold shadow-[0_0_12px_rgba(224,169,59,0.65)]" />
            <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-mendly-gold text-hero-pine shadow-lg">
              <GripVertical className="h-5 w-5" />
            </div>
          </div>
        </div>

        {/* Controls Bar — fully contained inside page width */}
        <div className="mt-5 flex w-full flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setSplit(88)}
              className="rounded-lg border border-mendly-green/15 bg-white px-3.5 py-2 text-mendly-green transition hover:bg-mendly-mint"
            >
              View Before
            </button>
            <button
              type="button"
              onClick={() => setSplit(50)}
              className="rounded-lg border border-mendly-green/15 bg-white px-3.5 py-2 text-mendly-green transition hover:bg-mendly-mint"
            >
              50 / 50
            </button>
            <button
              type="button"
              onClick={() => setSplit(12)}
              className="rounded-lg bg-hero-pine px-3.5 py-2 text-hero-cream transition hover:opacity-95"
            >
              View Mendly
            </button>
          </div>

          <input
            type="range"
            min={8}
            max={92}
            value={split}
            onChange={(e) => setSplit(Number(e.target.value))}
            aria-label="Drag to compare Before and After Mendly"
            className="w-full max-w-60 accent-mendly-gold"
          />
        </div>
      </div>
    </div>
  );
}