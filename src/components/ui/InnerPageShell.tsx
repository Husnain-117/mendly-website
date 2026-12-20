"use client";

import { usePathname } from "next/navigation";
import InnerPageHero from "@/components/ui/InnerPageHero";
import StickyReveal from "@/components/ui/StickyReveal";

export default function InnerPageShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname() || "/";

  if (pathname === "/") {
    return <main className="min-h-screen">{children}</main>;
  }

  if (pathname === "/admin" || pathname === "/login") {
    return (
      <>
        <InnerPageHero />
        <main className="min-h-screen">{children}</main>
      </>
    );
  }

  return (
    <StickyReveal
      pinned={<InnerPageHero fullHeight />}
      incoming={<main className="min-h-screen">{children}</main>}
    />
  );
}