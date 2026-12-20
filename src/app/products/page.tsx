import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import {
  PRIMARY_CTA,
  PRODUCTS,
  PRICING_PLANS,
  HOW_IT_WORKS_STEPS,
} from "@/data/mendly";
import FAQAccordion from "@/components/ui/FAQAccordion";
import StickyCardStack from "@/components/ui/StickyCardStack";
import ScrollMotionBox from "@/components/ui/ScrollMotionBox";

const PRODUCT_FAQS = [
  {
    q: "Does Mendly send messages automatically without human approval?",
    a: "No. Mendly prepares structured research briefs and personalized opening drafts, while your team verifies facts, approves wording, and sends manually.",
  },
  {
    q: "Can we use the products together with our existing CRM?",
    a: "Yes. Mendly integrates with CRM pipelines, calendars, forms, and messaging channels, or configures a unified workspace for your team.",
  },
  {
    q: "How are the monthly plans structured?",
    a: "Launch ($297/mo) focuses on Capture, Growth ($597/mo) adds Nurture and Sales Tracker, Studio ($797/mo) covers the full 5-stage customer journey, and Enterprise is custom-scoped.",
  },
];

export default function ProductsPage() {
  return (
    <div>
      {/* 6 Products — Slide-Over-Slide Stacking */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-mendly-gold">
              Mendly Platform
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold md:text-4xl">
              The 6 Mendly Products
            </h2>
          </div>
          <StickyCardStack>
            {PRODUCTS.map((product, idx) => (
              <div
                key={product.id}
                className="grid items-start gap-6 lg:grid-cols-3 lg:gap-10"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-bold tracking-wider text-mendly-gold">
                      PRODUCT 0{idx + 1}
                    </span>
                    <span className="rounded bg-mendly-mint px-2.5 py-0.5 font-semibold text-mendly-green">
                      {product.tag}
                    </span>
                  </div>
                  <h3 className="mt-2 font-serif text-2xl font-bold text-mendly-green">
                    {product.name}
                  </h3>
                  <p className="mt-2 text-sm text-mendly-muted">
                    {product.shortDesc}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-mendly-muted">
                    Key Outcomes
                  </p>
                  <ul className="mt-3 space-y-2">
                    {product.outcomes.map((o) => (
                      <li
                        key={o}
                        className="flex items-start gap-2 text-sm text-mendly-ink"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-mendly-green" />
                        <span>{o}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl bg-mendly-mint p-5">
                  <p className="text-xs font-bold uppercase tracking-wide text-mendly-green">
                    Best For
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-mendly-ink">
                    {product.bestFor}
                  </p>
                  <Link
                    href={PRIMARY_CTA.href}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-mendly-green hover:underline"
                  >
                    {PRIMARY_CTA.label} <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </StickyCardStack>
        </div>
      </section>

      {/* How Products Work Together — Scroll Motion Cards */}
      <section className="bg-mendly-mint py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold">
            How the Products Work Together
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
            {HOW_IT_WORKS_STEPS.map((s, idx) => (
              <ScrollMotionBox key={s.step} delay={idx * 0.06} className="h-full">
                <div className="card-3d h-full rounded-xl border border-mendly-green/15 bg-white p-4">
                  <p className="text-xs font-bold text-mendly-gold">{s.step}</p>
                  <p className="mt-1 font-serif text-base font-bold text-mendly-green">
                    {s.tool}
                  </p>
                  <p className="mt-1 text-xs text-mendly-muted">{s.title}</p>
                </div>
              </ScrollMotionBox>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Plans — Slide-Over-Slide Stacking */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <h2 className="font-serif text-3xl font-bold md:text-4xl">
              Plans & Who Each Setup Fits Best
            </h2>
            <p className="mt-2 text-mendly-muted">
              One clear monthly plan built around your customer journey stage.
            </p>
          </div>

          <StickyCardStack>
            {PRICING_PLANS.map((plan) => (
              <div
                key={plan.name}
                className="grid items-start gap-6 lg:grid-cols-[0.9fr_1.3fr_auto] lg:gap-10"
              >
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-mendly-gold">
                    {plan.stage}
                  </p>
                  <h3 className="mt-1.5 font-serif text-2xl font-bold text-mendly-green">
                    {plan.name}
                  </h3>
                  <p className="mt-2 text-3xl font-bold text-mendly-green">
                    {plan.price}
                    <span className="text-sm font-normal text-mendly-muted">
                      {plan.period}
                    </span>
                  </p>
                  <p className="mt-2 text-sm text-mendly-muted">{plan.bestFor}</p>
                </div>

                <ul className="space-y-2.5 rounded-xl bg-mendly-mint p-5 text-sm text-mendly-ink">
                  {plan.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-mendly-green" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex items-center lg:self-center">
                  <Link
                    href={PRIMARY_CTA.href}
                    className="inline-flex items-center gap-2 rounded-lg bg-mendly-green px-5 py-3 text-sm font-semibold text-white transition hover:bg-hero-forest"
                  >
                    {PRIMARY_CTA.label}
                    <ArrowRight className="h-4 w-4 text-mendly-gold" />
                  </Link>
                </div>
              </div>
            ))}
          </StickyCardStack>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 font-serif text-3xl font-bold">Product FAQs</h2>
          <FAQAccordion items={PRODUCT_FAQS} />
        </div>
      </section>
    </div>
  );
}