"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function MotionReveal({
  children,
  delay = 0,
  y = 28,
  staggerChildren = false,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  staggerChildren?: boolean;
  className?: string;
}) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const targets = staggerChildren ? el.children : el;
      gsap.from(targets, {
        y,
        opacity: 0.99,
        duration: 0.65,
        delay,
        stagger: staggerChildren ? 0.08 : 0,
        ease: "power3.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          once: true,
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, [delay, y, staggerChildren]);

  return (
    <div ref={rootRef} className={className}>
      {children}
    </div>
  );
}