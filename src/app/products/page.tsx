import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import {
  PRIMARY_CTA,
  PRODUCTS,
  PRICING_PLANS,
  HOW_IT_WORKS_STEPS,
} from "@/data/mendly";
import FAQAccordion from "@/components/ui/FAQAccordion";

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
      {/* 1. Hero */}
      <section className="border-b border-mendly-green/10 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-mendly-gold">
            Mendly Platform Overview
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl font-bold md:text-5xl">
            Six focused tools built to turn prospect research into pipeline.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-mendly-muted">
            Every Mendly product supports one cohesive, human-reviewed outbound
            system—from ideal-customer scoring to campaign analytics.
          </p>
          <div className="mt-8">
            <Link
              href={PRIMARY_CTA.href}
              className="inline-flex items-center gap-2 rounded-lg bg-mendly-green px-6 py-3.5 text-sm font-semibold text-white"
            >
              {PRIMARY_CTA.label}
              <ArrowRight className="h-4 w-4 text-mendly-gold" />
            </Link>
          </div>
        </div>
      </section>

      {/* 2. All 6 Products */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold">
            The 6 Mendly Products
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PRODUCTS.map((product) => (
              <div
                key={product.id}
                className="flex flex-col justify-between card-3d rounded-2xl border border-mendly-green/15 bg-white p-6"
              >
                <div>
                  <span className="rounded-md bg-mendly-mint px-2.5 py-1 text-xs font-semibold text-mendly-green">
                    {product.tag}
                  </span>
                  <h3 className="mt-3 font-serif text-2xl font-bold">
                    {product.name}
                  </h3>
                  <p className="mt-2 text-sm text-mendly-muted">
                    {product.shortDesc}
                  </p>
                  <ul className="mt-4 space-y-2 border-t border-mendly-green/10 pt-4">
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
                <p className="mt-5 rounded-lg bg-mendly-cream p-3 text-xs text-mendly-muted">
                  <strong className="text-mendly-green">Best for:</strong>{" "}
                  {product.bestFor}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. How Products Work Together */}
      <section className="bg-mendly-mint py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold">
            How the Products Work Together
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
            {HOW_IT_WORKS_STEPS.map((s) => (
              <div
                key={s.step}
                className="rounded-xl border border-mendly-green/15 bg-white p-4"
              >
                <p className="text-xs font-bold text-mendly-gold">{s.step}</p>
                <p className="mt-1 font-serif text-base font-bold text-mendly-green">
                  {s.tool}
                </p>
                <p className="mt-1 text-xs text-mendly-muted">{s.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4 & 5. Pricing & Who Each Setup Fits Best */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold">
            Plans & Who Each Setup Fits Best
          </h2>
          <p className="mt-2 text-mendly-muted">
            One clear monthly plan built around your customer journey stage.
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {PRICING_PLANS.map((plan) => (
              <div
                key={plan.name}
                className={`flex flex-col justify-between card-3d rounded-2xl border p-6 ${
                  plan.popular
                    ? "border-mendly-green bg-mendly-green text-white"
                    : "border-mendly-green/15 bg-white"
                }`}
              >
                <div>
                  <p
                    className={`text-xs font-bold uppercase tracking-wider ${
                      plan.popular ? "text-mendly-gold" : "text-mendly-muted"
                    }`}
                  >
                    {plan.stage}
                  </p>
                  <h3
                    className={`mt-2 font-serif text-2xl font-bold ${
                      plan.popular ? "text-white" : "text-mendly-green"
                    }`}
                  >
                    {plan.name}
                  </h3>
                  <p className="mt-3 text-3xl font-bold">
                    {plan.price}
                    <span className="text-sm font-normal opacity-75">
                      {plan.period}
                    </span>
                  </p>
                  <p
                    className={`mt-3 text-sm ${
                      plan.popular ? "text-white/80" : "text-mendly-muted"
                    }`}
                  >
                    {plan.bestFor}
                  </p>
                  <ul className="mt-5 space-y-2 text-sm">
                    {plan.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-mendly-gold" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href={PRIMARY_CTA.href}
                  className={`mt-6 block rounded-lg py-2.5 text-center text-sm font-semibold ${
                    plan.popular
                      ? "bg-mendly-gold text-mendly-green"
                      : "bg-mendly-green text-white"
                  }`}
                >
                  {PRIMARY_CTA.label}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FAQs */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 font-serif text-3xl font-bold">Product FAQs</h2>
          <FAQAccordion items={PRODUCT_FAQS} />
        </div>
      </section>
    </div>
  );
}