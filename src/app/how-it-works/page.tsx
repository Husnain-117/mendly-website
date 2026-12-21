"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import { HOW_IT_WORKS_STEPS, PRIMARY_CTA } from "@/data/mendly";
import MotionHero from "@/components/motion/MotionHero";
import MotionReveal from "@/components/motion/MotionReveal";
import HowItWorksStory from "@/components/motion/HowItWorksStory";
import BeforeAfterSlider from "@/components/motion/BeforeAfterSlider";
import AnimatedFAQ from "@/components/motion/AnimatedFAQ";
import MagneticButton from "@/components/motion/MagneticButton";

const WORKFLOW_FAQS = [
  {
    q: "How long does it take to launch the first batch?",
    a: "We define your ICP and target bottleneck first, configure your research and tracking workflow, and launch your first reviewed batch within the agreed onboarding scope.",
  },
  {
    q: "Who approves the final outreach messages?",
    a: "A person on your team always verifies the research facts and approves the wording before sending.",
  },
];

export default function HowItWorksPage() {
  const reduced = useReducedMotion();

  return (
    <div>
      {/* 1. DARK GREEN — Hero + Marquee */}
      <MotionHero
        badge="Methodology & Process"
        titleWords={[
          "Understand",
          "the",
          "person",
          "first.",
          "Then",
          "decide",
          "whether",
          "to",
          "write",
          "at",
          "all.",
        ]}
        highlightWords={["first.", "write"]}
        subtitle="Our 6-step workflow replaces guesswork and generic volume with researched, human-reviewed conversations."
        primaryCta={PRIMARY_CTA}
        secondaryCta={{ label: "See the 6 Steps", href: "#six-steps" }}
        marqueeItems={HOW_IT_WORKS_STEPS.map((s) => `${s.step} • ${s.title}`)}
      />

      {/* 2. CREAM — 6-Step Pinned Scroll Story */}
      <section id="six-steps" className="bg-hero-cream py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionReveal className="mb-12 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-widest text-mendly-gold">
              Step-By-Step System
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold leading-tight text-mendly-green md:text-4xl">
              The 6-Step Outbound Breakdown
            </h2>
          </MotionReveal>

          <HowItWorksStory />
        </div>
      </section>

      {/* 3. DARK GREEN — Human Review Banner with Animated Shield */}
      <section className="bg-hero-pine py-16 text-white">
        <div className="mx-auto flex max-w-5xl flex-col gap-6 px-4 sm:px-6 lg:px-8 md:flex-row md:items-center">
          <div className="relative flex h-20 w-20 shrink-0 items-center justify-center">
            <motion.span
              aria-hidden="true"
              animate={
                reduced
                  ? undefined
                  : { scale: [1, 1.28, 1], opacity: [0.45, 0.12, 0.45] }
              }
              transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0 rounded-full border-2 border-mendly-gold"
            />
            <motion.span
              aria-hidden="true"
              animate={reduced ? undefined : { scale: [0.95, 1.08, 0.95] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
              className="flex h-14 w-14 items-center justify-center rounded-2xl bg-hero-forest text-mendly-gold shadow-lg"
            >
              <ShieldCheck className="h-8 w-8" />
            </motion.span>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-mendly-gold">
              Quality & Trust Standard
            </p>
            <h2 className="mt-1 font-serif text-2xl font-bold leading-tight text-white md:text-3xl">
              Human-Reviewed Outreach Standard
            </h2>
            <p className="mt-2 text-sm text-hero-mint/85 md:text-base">
              AI supports research, scoring, and drafting—while people keep
              judgment, relationships, fact-checking, and final approval. Nothing
              customer-facing goes out blindly.
            </p>
          </div>
        </div>
      </section>

      {/* 4. WHITE — Draggable Before vs. After Comparison Slider */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <MotionReveal className="mb-10 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-mendly-gold">
              Interactive Comparison
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold leading-tight text-mendly-green md:text-4xl">
              Before vs. After Mendly
            </h2>
            <p className="mt-2 text-sm text-mendly-muted">
              Drag the gold handle left or right to compare old cold volume with
              Mendly’s research-first workflow.
            </p>
          </MotionReveal>

          <BeforeAfterSlider />
        </div>
      </section>

      {/* 5. MINT — Animated FAQ Accordion + CTA */}
      <section className="bg-mendly-mint py-20 lg:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <MotionReveal>
            <h2 className="mb-8 font-serif text-3xl font-bold leading-tight text-mendly-green">
              Workflow FAQs
            </h2>
            <AnimatedFAQ items={WORKFLOW_FAQS} />
          </MotionReveal>

          <MotionReveal className="mt-14 flex flex-col items-start justify-between gap-6 rounded-3xl bg-hero-pine p-8 text-hero-cream sm:flex-row sm:items-center sm:p-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-mendly-gold">
                Start Your First Batch
              </p>
              <h3 className="mt-2 font-serif text-2xl font-bold text-white">
                See how the 6-step system fits your team.
              </h3>
            </div>
            <MagneticButton href={PRIMARY_CTA.href} variant="gold">
              {PRIMARY_CTA.label}
            </MagneticButton>
          </MotionReveal>
        </div>
      </section>
    </div>
  );
}