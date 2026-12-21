import { AUDIENCES, PRIMARY_CTA, SECONDARY_CTA } from "@/data/mendly";
import MotionHero from "@/components/motion/MotionHero";
import MotionReveal from "@/components/motion/MotionReveal";
import {
  HumanControlBand,
  ToolsOrbitDiagram,
  WhoItsForTabs,
} from "@/components/motion/WhoItsForSections";

export default function WhoItsForPage() {
  return (
    <div>
      {/* 1. DARK GREEN — MotionHero */}
      <MotionHero
        badge="Who It’s For"
        titleWords={[
          "Built",
          "for",
          "teams",
          "that",
          "rely",
          "on",
          "thoughtful",
          "outbound—not",
          "mass",
          "spam.",
        ]}
        highlightWords={["thoughtful", "outbound—not"]}
        subtitle="Designed for founders, sales leaders, BD teams, agencies, consultants, and service providers using LinkedIn and multi-channel outreach."
        primaryCta={PRIMARY_CTA}
        secondaryCta={SECONDARY_CTA}
        marqueeItems={AUDIENCES.map((a) => a.role)}
      />

      {/* 2. CREAM — 6 Teams Interactive Auto-Advancing Tabs */}
      <section className="bg-hero-cream py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionReveal className="mb-10 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-widest text-mendly-gold">
              Team Breakdown
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold leading-tight text-mendly-green md:text-4xl">
              Audience Breakdown & Supporting Tools
            </h2>
          </MotionReveal>

          <WhoItsForTabs />
        </div>
      </section>

      {/* 3. WHITE — Orbit Diagram of Tools */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionReveal className="mb-12 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-widest text-mendly-gold">
              Connected Ecosystem
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold leading-tight text-mendly-green md:text-4xl">
              How Mendly Tools Connect Around Your Team
            </h2>
          </MotionReveal>

          <ToolsOrbitDiagram />
        </div>
      </section>

      {/* 4. DARK GREEN — Quality & Human Control Band */}
      <section className="bg-hero-pine py-20 text-hero-cream lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <HumanControlBand />
        </div>
      </section>
    </div>
  );
}