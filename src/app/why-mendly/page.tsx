import { DIFFERENTIATORS, PRIMARY_CTA, SECONDARY_CTA } from "@/data/mendly";
import MotionHero from "@/components/motion/MotionHero";
import MotionReveal from "@/components/motion/MotionReveal";
import {
  SprayVsMendlySplit,
  WhyPrinciplesStack,
} from "@/components/motion/WhyMendlySections";

export default function WhyMendlyPage() {
  return (
    <div>
      {/* 1. DARK GREEN — MotionHero */}
      <MotionHero
        badge="Why Choose Mendly"
        titleWords={[
          "Why",
          "Research-First",
          "Outbound",
          "Wins",
          "Every",
          "Time.",
        ]}
        highlightWords={["Research-First", "Wins"]}
        subtitle="Sending 1,000 generic messages burns your market. Understanding 25 right buyers builds real pipeline."
        primaryCta={PRIMARY_CTA}
        secondaryCta={SECONDARY_CTA}
        marqueeItems={DIFFERENTIATORS.map((d) => d.title)}
      />

      {/* 2. CREAM — 5 Principles Sticky Stacked Cards with Illustrations */}
      <section className="bg-hero-cream py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionReveal className="mb-12 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-widest text-mendly-gold">
              Core Principles
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold leading-tight text-mendly-green md:text-4xl">
              Mendly’s 5 Core Differentiators
            </h2>
          </MotionReveal>

          <WhyPrinciplesStack />
        </div>
      </section>

      {/* 3. MINT — Split Screen Comparison */}
      <section className="bg-mendly-mint py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionReveal className="mb-10 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-widest text-mendly-gold">
              System Comparison
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold leading-tight text-mendly-green md:text-4xl">
              Spray-and-Pray vs. Mendly’s System
            </h2>
          </MotionReveal>

          <SprayVsMendlySplit />
        </div>
      </section>
    </div>
  );
}