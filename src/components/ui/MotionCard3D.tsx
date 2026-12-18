"use client";

import { useEffect, useRef, useState } from "react";

interface MotionCard3DProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export default function MotionCard3D({
  children,
  className = "",
  delay = 0,
}: MotionCard3DProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0, z: 0 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -y * 10, y: x * 10, z: 14 });
  };

  const handleLeave = () => setTilt({ x: 0, y: 0, z: 0 });

  return (
    <div style={{ perspective: "1000px" }} className="h-full">
      <div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{
          transformStyle: "preserve-3d",
          transitionDelay: visible ? `${delay}ms` : "0ms",
          transform: visible
            ? `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) translateZ(${tilt.z}px)`
            : "translateY(24px) scale(0.97)",
        }}
        className={`h-full transition-all duration-300 ease-out ${
          visible ? "opacity-100" : "opacity-0"
        } ${tilt.z > 0 ? "shadow-xl" : ""} ${className}`}
      >
        {children}
      </div>
    </div>
  );
}