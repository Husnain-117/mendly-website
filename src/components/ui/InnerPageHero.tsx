"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { PRIMARY_CTA } from "@/data/mendly";
import HeroTrustStrip from "@/components/hero/HeroTrustStrip";

interface HeroMeta {
  badge: string;
  titleBefore: string;
  highlight: string;
  titleAfter: string;
  subtitle: string;
}

const ROUTE_META: Record<string, HeroMeta> = {
  "/products": {
    badge: "Mendly Platform",
    titleBefore: "Six focused tools to",
    highlight: "turn research",
    titleAfter: "into pipeline.",
    subtitle: "Every Mendly product supports one cohesive, human-reviewed outbound system, from scoring to analytics.",
  },
  "/services": {
    badge: "Services & Solutions",
    titleBefore: "Eight connected services to",
    highlight: "mend every",
    titleAfter: "outbound gap.",
    subtitle: "Connect AI prospect research, ICP profiling, CRM follow-ups, and conversation intelligence.",
  },
  "/how-it-works": {
    badge: "How It Works",
    titleBefore: "Six practical steps from",
    highlight: "targeting",
    titleAfter: "to real replies.",
    subtitle: "A disciplined, repeatable workflow where AI researches and humans stay in full control.",
  },
  "/problems": {
    badge: "Problems We Solve",
    titleBefore: "Fix the",
    highlight: "bottlenecks",
    titleAfter: "leaking your pipeline.",
    subtitle: "Most businesses do not have a technology problem, they have an outbound and follow-up bottleneck.",
  },
  "/who-its-for": {
    badge: "Who It’s For",
    titleBefore: "Built for teams that",
    highlight: "win through",
    titleAfter: "conversations.",
    subtitle: "Designed for founders, sales leaders, BD teams, agencies, and consultants across KSA, UAE & UK.",
  },
  "/why-mendly": {
    badge: "Why Mendly",
    titleBefore: "Why",
    highlight: "research-first",
    titleAfter: "outbound wins every time.",
    subtitle: "Quality batches and verified context beat 1,000-lead cold blasts every single week.",
  },
  "/case-studies": {
    badge: "Case Studies & Proof",
    titleBefore: "Real workflows and",
    highlight: "measurable",
    titleAfter: "pipeline proof.",
    subtitle: "See how lean teams turn scattered prospecting into steady executive conversations.",
  },
  "/about": {
    badge: "About Mendly",
    titleBefore: "We find your bottleneck and",
    highlight: "mend it",
    titleAfter: "with AI.",
    subtitle: "Research-first outbound systems and connected operations built for growing B2B teams.",
  },
  "/blog": {
    badge: "Mendly Blog",
    titleBefore: "Playbooks, guides &",
    highlight: "research-first",
    titleAfter: "insights.",
    subtitle: "Actionable articles on prospect research, qualification scorecards, and AI growth workflows.",
  },
  "/insights": {
    badge: "Insights & Guides",
    titleBefore: "Practical",
    highlight: "AI workflow",
    titleAfter: "& outbound guides.",
    subtitle: "Step-by-step playbooks for founders and sales teams building repeatable pipeline.",
  },
  "/admin": {
    badge: "Mendly Control Center",
    titleBefore: "Manage your Mendly",
    highlight: "content & leads",
    titleAfter: "in one place.",
    subtitle: "Publish blog articles, update insights, and track incoming demo consultation requests.",
  },
  "/book-demo": {
    badge: "Book a Demo",
    titleBefore: "Tell us your biggest",
    highlight: "bottleneck",
    titleAfter: "in 20 minutes.",
    subtitle: "No slides and no sales script, just a focused working conversation on your workflow.",
  },
  "/login": {
    badge: "Client Workspace",
    titleBefore: "Sign in to your",
    highlight: "Mendly growth",
    titleAfter: "workspace.",
    subtitle: "Access research briefs, lead scorecards, human-reviewed drafts, and pipeline tracking.",
  },
  "/trust-privacy": {
    badge: "Trust, Privacy & Terms",
    titleBefore: "Built with",
    highlight: "human control,",
    titleAfter: "privacy & trust.",
    subtitle: "Transparent data practices, verified public research, and human approval before every send.",
  },
};

function getMeta(pathname: string): HeroMeta {
  if (ROUTE_META[pathname]) return ROUTE_META[pathname];
  if (pathname.startsWith("/blog/")) return ROUTE_META["/blog"];
  if (pathname.startsWith("/services/")) return ROUTE_META["/services"];
  return {
    badge: "Mendly • Research-First Outbound AI",
    titleBefore: "We find your biggest bottleneck and",
    highlight: "mend it",
    titleAfter: "with AI.",
    subtitle: "Structured prospect research, human-reviewed outreach, and connected CRM workflows.",
  };
}

export default function InnerPageHero({ fullHeight = false }: { fullHeight?: boolean }) {
  const pathname = usePathname() || "/";
  if (pathname === "/") return null;
  const meta = getMeta(pathname);

  return (
    <section
      key={pathname}
      aria-label={meta.badge}
      className={`relative isolate flex w-full flex-col overflow-clip bg-hero-pine text-hero-cream ${
        fullHeight ? "h-full" : "border-b border-hero-forest/20"
      }`}
    >
      <div aria-hidden="true" className="hero-dark-dots pointer-events-none absolute inset-0 -z-20 opacity-85" />
      <div aria-hidden="true" className="hero-glow-enter pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div
          className="hero-glow-breath absolute right-[-6%] top-1/2 h-112 w-md -translate-y-1/2 rounded-full lg:h-136 lg:w-136"
          style={{ background: "radial-gradient(circle, rgba(31,77,58,0.65) 0%, rgba(18,53,42,0) 70%)" }}
        />
        <div
          className="absolute left-[-8%] top-[-18%] h-88 w-88 rounded-full opacity-55"
          style={{ background: "radial-gradient(circle, rgba(31,77,58,0.5) 0%, rgba(18,53,42,0) 72%)" }}
        />
      </div>

      <div className="site-container grid flex-1 items-center gap-8 py-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-12">
        <div className="flex flex-col items-start text-left">
          <p className="hero-fade-up-1 text-xs font-bold uppercase tracking-[0.22em] text-hero-marigold">
            {meta.badge}
          </p>
          <h1
            className="hero-fade-up-1 mt-3 max-w-165 font-serif font-semibold tracking-[-0.02em] text-hero-cream"
            style={{
              fontSize: fullHeight ? "clamp(2.2rem, 3.8vw, 3.45rem)" : "clamp(1.85rem, 3vw, 2.6rem)",
              lineHeight: 1.1,
              textWrap: "balance",
            }}
          >
            {meta.titleBefore}{" "}
            <em className="font-serif font-normal italic text-hero-marigold">{meta.highlight}</em>{" "}
            {meta.titleAfter}
          </h1>
          <p className="hero-fade-up-2 mt-4 max-w-140 text-[15px] leading-relaxed text-hero-mint/85 sm:text-base">
            {meta.subtitle}
          </p>

          {pathname !== "/book-demo" && pathname !== "/admin" && (
            <div className="hero-fade-up-3 mt-7 flex flex-wrap items-center gap-3">
              <Link
                href={PRIMARY_CTA.href}
                className="group inline-flex min-h-11 items-center gap-2 rounded-lg bg-hero-marigold px-5 py-2.5 text-sm font-semibold text-hero-pine shadow-[0_12px_28px_-10px_rgba(242,184,75,0.38)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#f5c465]"
              >
                {PRIMARY_CTA.label}
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/"
                className="inline-flex min-h-11 items-center rounded-lg border border-hero-mint/25 bg-hero-forest/40 px-5 py-2.5 text-sm font-semibold text-hero-cream backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-hero-mint/45 hover:bg-hero-forest/75"
              >
                Back to Home
              </Link>
            </div>
          )}
        </div>

        <div className="hero-sculpture-enter-right hidden items-center justify-end lg:flex">
          <Image
            src="/images/hero-clay-trimmed.png"
            alt="Mendly 3D illustration"
            width={571}
            height={547}
            priority
            className={`hero-artifact-float pointer-events-none h-auto w-full select-none object-contain drop-shadow-[0_24px_34px_rgba(3,18,12,0.46)] ${
              fullHeight ? "max-w-105" : "max-w-65"
            }`}
          />
        </div>
      </div>

      {fullHeight && <HeroTrustStrip />}
    </section>
  );
}