"use client";

import { useRef, useState } from "react";

export default function MotionCard3D({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, sx: 50, sy: 50, active: false });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || window.innerWidth < 1024) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 7,
      ry: (px - 0.5) * 7,
      sx: px * 100,
      sy: py * 100,
      active: true,
    });
  };

  const reset = () =>
    setTilt({ rx: 0, ry: 0, sx: 50, sy: 50, active: false });

  return (
    <div
      ref={cardRef}
      
      data-tilt-managed="true"
      onPointerMove={handleMove}
      onPointerLeave={reset}
      style={{
        transform: tilt.active
          ? `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(-4px)`
          : "perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)",
      }}
      className={`relative rounded-2xl border transition-all duration-200 ease-out will-change-transform ${
        tilt.active
          ? "border-[#E0A93B]/65 shadow-[0_20px_42px_-16px_rgba(19,52,40,0.22)]"
          : "border-[#133428]/12 shadow-[0_8px_24px_-12px_rgba(19,52,40,0.08)]"
      } ${className}`}
    >
      <div
        aria-hidden="true"
        style={{
          opacity: tilt.active ? 1 : 0,
          background: `radial-gradient(380px circle at ${tilt.sx}% ${tilt.sy}%, rgba(224,169,59,0.14), transparent 65%)`,
        }}
        className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-200"
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}