"use client";

import { motion } from "framer-motion";

interface MiniVisualProps {
  slug: string;
  reducedMotion: boolean;
}

/**
 * Pure SVG/CSS decorative mini visuals for the 4 wide Bento service cards
 * (01, 06, 07, 08). Zero external images, zero fabricated text or numbers.
 */
export default function ServiceMiniVisual({
  slug,
  reducedMotion,
}: MiniVisualProps) {
  const pulse = (delay: number) =>
    reducedMotion
      ? undefined
      : {
          opacity: [0.6, 1, 0.6],
          transition: {
            duration: 5.5,
            repeat: Infinity,
            ease: "easeInOut" as const,
            delay,
          },
        };

  const floatY = (delay: number, distance = 5) =>
    reducedMotion
      ? undefined
      : {
          y: [0, -distance, 0],
          transition: {
            duration: 5.8,
            repeat: Infinity,
            ease: "easeInOut" as const,
            delay,
          },
        };

  // 01 — Dark card: Profile card with highlighted lines & scanning bar
  if (slug === "ai-prospect-research") {
    return (
      <div
        aria-hidden="true"
        className="relative flex h-full min-h-[156px] w-full items-center justify-center overflow-hidden rounded-2xl border border-white/[0.08] bg-[#1A4A37] p-5"
      >
        <motion.div
          animate={floatY(0, 5)}
          className="relative w-full max-w-[230px] overflow-hidden rounded-xl border border-white/10 bg-[#123628]/90 p-4 shadow-lg"
        >
          {/* Scanning line sweeping softly */}
          {!reducedMotion && (
            <motion.div
              animate={{ y: [-12, 118, -12] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#F2B84B] to-transparent opacity-80"
            />
          )}

          <div className="flex items-center gap-3">
            <span className="h-9 w-9 shrink-0 rounded-full bg-[#F2B84B]/20 ring-1 ring-[#F2B84B]/40" />
            <div className="flex-1 space-y-2">
              <div className="h-2.5 w-3/4 rounded-full bg-[#FAF7F0]/35" />
              <div className="h-2 w-1/2 rounded-full bg-[#A9C9B1]/25" />
            </div>
          </div>

          <div className="mt-4 space-y-2">
            <motion.div
              animate={pulse(0.2)}
              className="h-2 w-full rounded-full bg-[#F2B84B]/45"
            />
            <div className="h-2 w-5/6 rounded-full bg-[#E4F0E7]/18" />
            <motion.div
              animate={pulse(1.1)}
              className="h-2 w-2/3 rounded-full bg-[#A9C9B1]/40"
            />
          </div>
        </motion.div>
      </div>
    );
  }

  // 06 — Light card: Mini calendar/batch grid with gold-highlighted cells
  if (slug === "campaign-planning") {
    const activeCells = new Set([1, 4, 6, 9, 10, 14]);
    return (
      <div
        aria-hidden="true"
        className="relative flex h-full min-h-[156px] w-full items-center justify-center overflow-hidden rounded-2xl bg-[#E6EFEA] p-5"
      >
        <motion.div
          animate={floatY(0.3, 5)}
          className="w-full max-w-[230px] rounded-xl border border-[#14352A]/[0.08] bg-white p-3.5 shadow-sm"
        >
          <div className="mb-3 flex items-center justify-between">
            <div className="h-2 w-16 rounded-full bg-[#14352A]/20" />
            <div className="flex gap-1">
              <span className="h-2 w-2 rounded-full bg-mendly-gold" />
              <span className="h-2 w-2 rounded-full bg-[#14352A]/15" />
            </div>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {Array.from({ length: 16 }).map((_, idx) => {
              const highlighted = activeCells.has(idx);
              return (
                <motion.span
                  key={idx}
                  animate={highlighted ? pulse(idx * 0.25) : undefined}
                  className={
                    highlighted
                      ? "h-6 rounded-md bg-mendly-gold/80"
                      : "h-6 rounded-md bg-[#E6EFEA]"
                  }
                />
              );
            })}
          </div>
        </motion.div>
      </div>
    );
  }

  // 07 — Light card: Three connected nodes with flowing dotted line
  if (slug === "sales-workflow-design") {
    return (
      <div
        aria-hidden="true"
        className="relative flex h-full min-h-[156px] w-full items-center justify-center overflow-hidden rounded-2xl bg-[#E6EFEA] p-5"
      >
        <motion.div
          animate={floatY(0.6, 5)}
          className="relative flex w-full max-w-[240px] items-center justify-between"
        >
          {/* Connecting SVG dotted flow line */}
          <svg
            viewBox="0 0 240 24"
            className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2"
            fill="none"
          >
            <line
              x1="28"
              y1="12"
              x2="212"
              y2="12"
              stroke="#143628"
              strokeOpacity="0.28"
              strokeWidth="2.5"
              strokeDasharray="6 6"
            />
            {!reducedMotion && (
              <motion.circle
                cy="12"
                r="4"
                fill="#D9A438"
                animate={{ cx: [28, 212, 28] }}
                transition={{ duration: 5.4, repeat: Infinity, ease: "easeInOut" }}
              />
            )}
          </svg>

          {[0, 1, 2].map((node) => (
            <motion.div
              key={node}
              animate={pulse(node * 0.7)}
              className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-xl border shadow-sm ${
                node === 1
                  ? "border-mendly-gold/50 bg-[#F6E7C1]"
                  : "border-[#14352A]/10 bg-white"
              }`}
            >
              <span
                className={`h-3.5 w-3.5 rounded-full ${
                  node === 1 ? "bg-mendly-gold" : "bg-mendly-green/70"
                }`}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    );
  }

  // 08 — Light card: Small waveform + message bubbles
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full min-h-[156px] w-full flex-col items-center justify-center gap-3 overflow-hidden rounded-2xl bg-[#E6EFEA] p-5"
    >
      <motion.div
        animate={floatY(0.2, 4)}
        className="flex items-center gap-1.5 rounded-xl border border-[#14352A]/[0.08] bg-white px-4 py-3 shadow-sm"
      >
        {[14, 28, 20, 34, 24, 30, 16, 26, 18].map((h, idx) => (
          <motion.span
            key={idx}
            animate={
              reducedMotion
                ? undefined
                : {
                    scaleY: [0.55, 1, 0.55],
                    transition: {
                      duration: 2.2 + (idx % 3) * 0.4,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: idx * 0.14,
                    },
                  }
            }
            style={{ height: h }}
            className={`w-1.5 origin-center rounded-full ${
              idx === 3 || idx === 5 ? "bg-mendly-gold" : "bg-mendly-green/65"
            }`}
          />
        ))}
      </motion.div>

      <div className="flex w-full max-w-[220px] flex-col gap-1.5">
        <motion.div
          animate={floatY(0.9, 3)}
          className="h-3.5 w-2/3 self-start rounded-full rounded-bl-sm bg-white shadow-sm"
        />
        <motion.div
          animate={floatY(1.5, 3)}
          className="h-3.5 w-1/2 self-end rounded-full rounded-br-sm bg-mendly-gold/45"
        />
      </div>
    </div>
  );
}
