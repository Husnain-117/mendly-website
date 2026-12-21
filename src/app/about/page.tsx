import Link from "next/link";
import { PRIMARY_CTA, SECONDARY_CTA, SITE_INFO } from "@/data/mendly";
import MotionHero from "@/components/motion/MotionHero";
import MotionReveal from "@/components/motion/MotionReveal";
import BottleneckFlipCards from "@/components/motion/BottleneckFlipCards";
import {
  AboutProductsBento,
  AboutStepsTimeline,
} from "@/components/motion/AboutSectionsA";
import {
  AboutAudienceTabs,
  AboutPrinciplesSlider,
  AboutServicesCarousel,
} from "@/components/motion/AboutSectionsB";

export default function AboutPage() {
  return (
    <div>
      {/* 1. DARK GREEN — MotionHero (No repeated headline below hero) */}
      <MotionHero
        badge="Research-First • Human-Reviewed Outbound"
        titleWords={[
          "We",
          "find",
          "your",
          "biggest",
          "bottleneck",
          "and",
          "mend",
          "it",
          "with",
          "AI.",
        ]}
        highlightWords={["mend", "it"]}
        subtitle="Mendly turns public prospect context, company details, and recent activity into structured research briefs and human-reviewed outreach—so your team starts genuine business conversations instead of sending generic cold blasts."
        primaryCta={PRIMARY_CTA}
        secondaryCta={SECONDARY_CTA}
        marqueeItems={[
          ...SITE_INFO.regions,
          "Research-First Outbound",
          "Human-Reviewed Outreach",
          "6 Products & 8 Services",
        ]}
      />

      {/* 2. WHITE — 6 Problems as Flip Cards */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionReveal className="mb-12 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-mendly-gold">
              Problems Mendly Solves
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold leading-tight text-mendly-green md:text-4xl">
              Most outbound fails before the first message is sent.
            </h2>
            <p className="mt-3 text-sm text-mendly-muted">
              Hover or tap any card to flip and see how Mendly fixes the bottleneck.
            </p>
          </MotionReveal>

          <BottleneckFlipCards />
        </div>
      </section>

      {/* 3. CREAM — 6 Products as Bento Grid with Mini Animations */}
      <section className="bg-hero-cream py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionReveal className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-mendly-gold">
                Core Offerings
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold leading-tight text-mendly-green md:text-4xl">
                6 Products & 8 Connected Services
              </h2>
            </div>
            <div className="flex gap-4">
              <Link
                href="/products"
                className="text-sm font-semibold text-mendly-green underline"
              >
                Explore Products
              </Link>
              <Link
                href="/services"
                className="text-sm font-semibold text-mendly-green underline"
              >
                Explore Services
              </Link>
            </div>
          </MotionReveal>

          <AboutProductsBento />
        </div>
      </section>

      {/* 4. MINT — 6 Steps as Scroll-Drawing Timeline */}
      <section className="bg-mendly-mint py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionReveal className="mb-12 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-widest text-mendly-gold">
              How Mendly Works
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold leading-tight text-mendly-green md:text-4xl">
              Six steps from target definition to continuous improvement.
            </h2>
          </MotionReveal>

          <AboutStepsTimeline />
        </div>
      </section>

      {/* 5. DARK GREEN — 8 Services as Auto-Sliding Carousel */}
      <section className="bg-hero-pine py-20 text-hero-cream lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionReveal className="mb-12 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-mendly-gold">
              Workflow & Operations Support
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold leading-tight text-white md:text-4xl">
              How Mendly supports daily prospecting & conversion
            </h2>
            <p className="mt-3 text-sm text-hero-mint/80 md:text-base">
              From Clinics and Real Estate to Agencies and Lean B2B Teams, our
              8 services connect research, CRM pipelines, booking calendars, and
              conversation intelligence.
            </p>
          </MotionReveal>

          <AboutServicesCarousel />
        </div>
      </section>

      {/* 6. WHITE — Audiences as Interactive Tabs */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionReveal className="mb-10 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-widest text-mendly-gold">
              Who Mendly Is For
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold leading-tight text-mendly-green md:text-4xl">
              Built for teams that win business through real conversations.
            </h2>
          </MotionReveal>

          <AboutAudienceTabs />
        </div>
      </section>

      {/* 7. MINT — 5 Principles as a Slider like Home */}
      <section className="bg-mendly-mint py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionReveal className="mx-auto mb-10 max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-mendly-gold">
              What Makes Mendly Different
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold leading-tight text-mendly-green md:text-4xl">
              5 Core Principles Behind Every Workflow
            </h2>
          </MotionReveal>

          <AboutPrinciplesSlider />
        </div>
      </section>
    </div>
  );
}