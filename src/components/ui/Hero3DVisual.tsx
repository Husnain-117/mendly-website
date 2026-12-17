"use client";

import { useState } from "react";
import { CheckCircle2, Sparkles, UserCheck, TrendingUp } from "lucide-react";

export default function Hero3DVisual() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -y * 16, y: x * 16 });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      className="relative mx-auto flex min-h-95 w-full max-w-lg items-center justify-center py-6"
      style={{ perspective: "1100px" }}
    >
      {/* Background 3D Concentric Rings */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="h-72 w-72 animate-[spin_28s_linear_infinite] rounded-full border border-mendly-green/15" />
        <div className="absolute h-56 w-56 animate-[spin_20s_linear_infinite_reverse] rounded-full border border-dashed border-mendly-gold/40" />
      </div>

      {/* Main 3D Interactive Stack */}
      <div
        className="relative w-full transition-transform duration-200 ease-out"
        style={{
          transformStyle: "preserve-3d",
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        }}
      >
        {/* Base Card: Prospect Research Brief */}
        <div
          className="rounded-2xl border border-mendly-green/15 bg-white p-6 shadow-2xl"
          style={{ transform: "translateZ(20px)" }}
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-md bg-mendly-mint px-2.5 py-1 text-xs font-bold text-mendly-green">
              <Sparkles className="h-3.5 w-3.5 text-mendly-gold" />
              Prospect Research Brief
            </span>
            <span className="text-xs font-medium text-mendly-muted">
              Verified Context
            </span>
          </div>

          <h3 className="mt-4 font-serif text-xl font-bold text-mendly-green">
            Operations Director • Riyadh / Dubai
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-mendly-muted">
            Recent activity shows team expansion and high inbound enquiry
            volume across multiple channels with manual CRM follow-up.
          </p>

          <div className="mt-4 space-y-2 rounded-xl bg-mendly-cream p-3.5 text-xs">
            <p className="font-semibold text-mendly-green">
              Conversation Angle:
            </p>
            <p className="text-mendly-ink">
              “Noticed your team is scaling multi-branch bookings—how are you
              handling after-hours enquiries right now?”
            </p>
          </div>
        </div>

        {/* Floating 3D Badge (Top Right) */}
        <div
          className="absolute -right-3 -top-5 rounded-xl border border-mendly-gold/40 bg-mendly-green px-4 py-3 text-white shadow-xl"
          style={{ transform: "translateZ(65px)" }}
        >
          <div className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-mendly-gold" />
            <span className="text-xs font-semibold text-mendly-gold">
              Scorecard Fit
            </span>
          </div>
          <p className="mt-0.5 font-serif text-lg font-bold text-white">
            92 / 100
          </p>
        </div>

        {/* Floating 3D Pill (Bottom Left) */}
        <div
          className="absolute -bottom-5 -left-3 flex items-center gap-2.5 rounded-xl border border-mendly-green/15 bg-mendly-mint px-4 py-3 shadow-xl"
          style={{ transform: "translateZ(55px)" }}
        >
          <UserCheck className="h-5 w-5 text-mendly-green" />
          <div>
            <p className="text-xs font-bold text-mendly-green">
              Human Reviewed
            </p>
            <p className="flex items-center gap-1 text-[11px] text-mendly-muted">
              <CheckCircle2 className="h-3 w-3 text-mendly-green" /> Ready to
              send manually
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}