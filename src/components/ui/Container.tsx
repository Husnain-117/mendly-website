import type { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

/**
 * Shared site-wide horizontal container used identically by the Navbar,
 * Hero section, and HeroTrustStrip so left and right content edges align
 * pixel-for-pixel at every viewport width.
 */
export default function Container({ children, className = "" }: ContainerProps) {
  return (
    <div
      className={`site-container ${className}`.trim()}
    >
      {children}
    </div>
  );
}
