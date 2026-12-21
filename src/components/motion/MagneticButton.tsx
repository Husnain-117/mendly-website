"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface MagneticButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: "gold" | "green" | "outline-light" | "outline-dark";
  showArrow?: boolean;
  className?: string;
}

export default function MagneticButton({
  href,
  children,
  variant = "gold",
  showArrow = true,
  className = "",
}: MagneticButtonProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = wrapRef.current?.getBoundingClientRect();
    if (!rect) return;
    const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 8;
    setOffset({ x: dx, y: dy });
  };

  const reset = () => setOffset({ x: 0, y: 0 });

  const styles = {
    gold: "bg-[#E0A93B] text-[#133428] shadow-[0_12px_28px_-10px_rgba(224,169,59,0.45)] hover:bg-[#eab84f]",
    green: "bg-[#133428] text-[#F8F5EE] shadow-[0_10px_24px_-10px_rgba(19,52,40,0.45)] hover:bg-[#1f4d3a]",
    "outline-light":
      "border border-[#E5F0EB]/30 bg-[#1f4d3a]/40 text-[#F8F5EE] hover:border-[#E5F0EB]/60 hover:bg-[#1f4d3a]/70",
    "outline-dark":
      "border border-[#133428]/25 bg-white text-[#133428] hover:border-[#133428] hover:bg-[#E5F0EB]",
  }[variant];

  return (
    <div
      ref={wrapRef}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
      }}
      className="inline-block transition-transform duration-200 ease-out"
    >
      <Link
        href={href}
        className={`group relative inline-flex min-h-11 items-center gap-2 overflow-hidden rounded-lg px-5 py-3 text-sm font-semibold transition-colors duration-200 ${styles} ${className}`}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
        />
        <span className="relative z-10">{children}</span>
        {showArrow && (
          <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
        )}
      </Link>
    </div>
  );
}