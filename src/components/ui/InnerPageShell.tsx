"use client";

import { usePathname } from "next/navigation";
import InnerPageHero from "@/components/ui/InnerPageHero";
import StickyReveal from "@/components/ui/StickyReveal";
import PageTransition from "@/components/motion/PageTransition";

const BESPOKE_HERO_ROUTES = [
  "/services",
  "/how-it-works",
  "/about",
  "/who-its-for",
  "/why-mendly",
  "/blog",
  "/trust-privacy",
];

export default function InnerPageShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname() || "/";

  if (pathname === "/" || BESPOKE_HERO_ROUTES.includes(pathname)) {
    return (
      <main className="min-h-screen">
        <PageTransition>{children}</PageTransition>
      </main>
    );
  }

  if (pathname === "/admin" || pathname === "/login") {
    return (
      <>
        <InnerPageHero />
        <main className="min-h-screen">
          <PageTransition>{children}</PageTransition>
        </main>
      </>
    );
  }

  return (
    <StickyReveal
      pinned={<InnerPageHero fullHeight />}
      incoming={
        <main className="min-h-screen">
          <PageTransition>{children}</PageTransition>
        </main>
      }
    />
  );
}