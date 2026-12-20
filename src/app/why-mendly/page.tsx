import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DIFFERENTIATORS, PRIMARY_CTA } from "@/data/mendly";
import StickyCardStack from "@/components/ui/StickyCardStack";
import ScrollMotionBox from "@/components/ui/ScrollMotionBox";

export default function WhyMendlyPage() {
  return (
    <div>
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-mendly-gold">
              Why Choose Mendly
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold md:text-4xl">
              Mendly’s 5 Core Differentiators
            </h2>
          </div>

          <StickyCardStack>
            {DIFFERENTIATORS.map((d, i) => (
              <div
                key={d.title}
                className="grid items-center gap-6 lg:grid-cols-[0.8fr_1.4fr_auto] lg:gap-10"
              >
                <div>
                  <span className="text-xs font-bold tracking-wider text-mendly-gold">
                    PRINCIPLE 0{i + 1}
                  </span>
                  <h3 className="mt-1.5 font-serif text-2xl font-bold text-mendly-green">
                    {d.title}
                  </h3>
                </div>

                <p className="text-base leading-relaxed text-mendly-muted">
                  {d.desc}
                </p>

                <Link
                  href={PRIMARY_CTA.href}
                  className="inline-flex items-center gap-2 rounded-lg bg-mendly-green px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-hero-forest"
                >
                  {PRIMARY_CTA.label}
                  <ArrowRight className="h-3.5 w-3.5 text-mendly-gold" />
                </Link>
              </div>
            ))}
          </StickyCardStack>
        </div>
      </section>

      <section className="bg-mendly-mint py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold">
            Spray-and-Pray vs. Mendly’s System
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <ScrollMotionBox delay={0.05}>
              <div className="card-3d h-full rounded-2xl bg-white p-6 shadow-sm">
                <h3 className="font-serif text-xl font-bold">Spray-and-Pray</h3>
                <ul className="mt-4 space-y-2 text-sm text-mendly-muted">
                  <li>• Immediate pitch in message #1</li>
                  <li>• Unverified titles and stale data</li>
                  <li>• Fully automated blasts that get ignored</li>
                  <li>• Short-term volume, zero repeatability</li>
                </ul>
              </div>
            </ScrollMotionBox>
            <ScrollMotionBox delay={0.15}>
              <div className="card-3d h-full rounded-2xl bg-mendly-green p-6 text-white shadow-sm">
                <h3 className="font-serif text-xl font-bold text-white">
                  Mendly System
                </h3>
                <ul className="mt-4 space-y-2 text-sm text-white/85">
                  <li>• Consultative problem-discovery opener</li>
                  <li>• Live profile & company context brief</li>
                  <li>• Human review & manual sending control</li>
                  <li>• Batch learning via Sales Tracker & Insights</li>
                </ul>
              </div>
            </ScrollMotionBox>
          </div>
        </div>
      </section>
    </div>
  );
}