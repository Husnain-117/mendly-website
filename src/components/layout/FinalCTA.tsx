"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { PRIMARY_CTA, SECONDARY_CTA } from "@/data/mendly";

export default function FinalCTA() {
  const pathname = usePathname();
  if (pathname === "/book-demo") return null;

  return (
    <section className="border-t border-mendly-green/10 bg-mendly-green py-16 text-white md:py-20">
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-xs font-bold uppercase tracking-widest text-mendly-gold">
          Research First • Human Reviewed
        </p>
        <h2 className="mt-3 font-serif text-3xl font-bold text-white md:text-4xl">
          Turn Conversations Into Pipeline
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base text-white/80 md:text-lg">
          Tell us your biggest outbound or operational bottleneck in a focused
          20-minute working conversation. No slides and no generic sales script.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href={PRIMARY_CTA.href}
            className="inline-flex items-center gap-2 rounded-lg bg-mendly-gold px-6 py-3.5 text-sm font-bold text-mendly-green transition hover:opacity-95"
          >
            {PRIMARY_CTA.label}
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href={SECONDARY_CTA.href}
            className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            {SECONDARY_CTA.label}
          </Link>
        </div>
      </div>
    </section>
  );
}