import { CORE_SERVICES, PRIMARY_CTA } from "@/data/mendly";
import MotionHero from "@/components/motion/MotionHero";
import ServicesInteractivePanel from "@/components/motion/ServicesInteractivePanel";
import ServicesShowcaseGrid from "@/components/motion/ServicesShowcaseGrid";
import AnimatedFAQ from "@/components/motion/AnimatedFAQ";
import MotionReveal from "@/components/motion/MotionReveal";

const SERVICE_FAQS = [
  {
    q: "Do we need all 8 services at once?",
    a: "No. Mendly follows a 'one bottleneck at a time' rule. Most clients start with one or two connected workflows and expand after seeing real evidence.",
  },
  {
    q: "How does Mendly deliver custom systems alongside CRM tools?",
    a: "We configure proven platforms where they fit and build custom dashboards, APIs, AI voice/chat agents, or web workflows where standard tools fall short.",
  },
  {
    q: "Do you guarantee a fixed number of leads or sales?",
    a: "No. Mendly guarantees the agreed system, measurable tracking, and clean execution, while outcomes depend on your offer, market, and team follow-through.",
  },
];

export default function ServicesPage() {
  return (
    <div>
      {/* HERO — Dark Green with word-by-word reveal, gold underline & marquee */}
      <MotionHero
        badge="Services & Solutions"
        titleWords={[
          "Problem",
          "before",
          "product.",
          "Connected",
          "systems",
          "built",
          "around",
          "your",
          "workflow.",
        ]}
        highlightWords={["product.", "workflow."]}
        subtitle="Click any service below to view its dedicated page, deliverables, and the exact operational bottleneck it resolves."
        primaryCta={PRIMARY_CTA}
        secondaryCta={{ label: "Explore 8 Services", href: "#services-grid" }}
        marqueeItems={CORE_SERVICES.map((s) => `${s.number} • ${s.title}`)}
      />

      {/* 1. INTERACTIVE PANEL (Catch the bottlenecks) */}
      <section className="bg-hero-cream py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionReveal className="mb-12 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-widest text-mendly-gold">
              Research-First Outbound OS
            </p>
            <h2 className="mt-2 font-serif text-4xl font-bold leading-tight text-mendly-green md:text-5xl">
              Catch the bottlenecks costing you pipeline.
            </h2>
            <p className="mt-4 text-base text-mendly-muted md:text-lg">
              Problem before product. Connected systems built around your
              workflow—with humans firmly in control.
            </p>
          </MotionReveal>

          <ServicesInteractivePanel />
        </div>
      </section>

      {/* 2 & 3. SERVICE GRID (From research to real conversations) + END STRIP */}
      <div id="services-grid">
        <ServicesShowcaseGrid />
      </div>

      {/* FAQs */}
      <section className="bg-hero-cream py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <MotionReveal>
            <h2 className="mb-8 font-serif text-3xl font-bold leading-tight text-mendly-green">
              Service FAQs
            </h2>
            <AnimatedFAQ items={SERVICE_FAQS} />
          </MotionReveal>
        </div>
      </section>
    </div>
  );
}