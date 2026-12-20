import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { HOW_IT_WORKS_STEPS, PRIMARY_CTA } from "@/data/mendly";
import FAQAccordion from "@/components/ui/FAQAccordion";
import StickyCardStack from "@/components/ui/StickyCardStack";
import ScrollMotionBox from "@/components/ui/ScrollMotionBox";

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
  return (
    <div>
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-mendly-gold">
              Methodology & Process
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold md:text-4xl">
              The 6-Step Outbound Breakdown
            </h2>
          </div>

          <StickyCardStack>
            {HOW_IT_WORKS_STEPS.map((s) => (
              <div
                key={s.step}
                className="grid items-center gap-6 lg:grid-cols-[1fr_1.4fr_auto] lg:gap-10"
              >
                <div>
                  <span className="font-serif text-2xl font-bold text-mendly-gold">
                    STEP {s.step}
                  </span>
                  <h3 className="mt-1 font-serif text-2xl font-bold text-mendly-green">
                    {s.title}
                  </h3>
                </div>

                <div>
                  <span className="inline-block rounded-md bg-mendly-mint px-2.5 py-1 text-xs font-semibold text-mendly-green">
                    {s.tool}
                  </span>
                  <p className="mt-3 text-base leading-relaxed text-mendly-muted">
                    {s.desc}
                  </p>
                </div>

                <div>
                  <Link
                    href={PRIMARY_CTA.href}
                    className="inline-flex items-center gap-2 rounded-lg bg-mendly-green px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-hero-forest"
                  >
                    {PRIMARY_CTA.label}
                    <ArrowRight className="h-3.5 w-3.5 text-mendly-gold" />
                  </Link>
                </div>
              </div>
            ))}
          </StickyCardStack>
        </div>
      </section>

      <section className="bg-mendly-green py-16 text-white">
        <ScrollMotionBox className="mx-auto flex max-w-5xl flex-col gap-4 px-4 sm:px-6 lg:px-8 md:flex-row md:items-center">
          <ShieldCheck className="h-12 w-12 shrink-0 text-mendly-gold" />
          <div>
            <h2 className="font-serif text-2xl font-bold text-white">
              Human-Reviewed Outreach Standard
            </h2>
            <p className="mt-2 text-sm text-white/80 md:text-base">
              AI supports research, scoring, and drafting—while people keep
              judgment, relationships, fact-checking, and final approval. Nothing
              customer-facing goes out blindly.
            </p>
          </div>
        </ScrollMotionBox>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold">
            Before vs. After Mendly
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <ScrollMotionBox delay={0.05}>
              <div className="card-3d h-full rounded-2xl border border-mendly-green/15 bg-white p-6">
                <h3 className="font-serif text-xl font-bold">Old Outbound</h3>
                <ul className="mt-4 space-y-2 text-sm text-mendly-muted">
                  <li>• Scraping huge lists with random job titles</li>
                  <li>• Sending identical cold templates to thousands</li>
                  <li>• Forgetting follow-ups in messy spreadsheets</li>
                  <li>• Zero visibility into which message angles work</li>
                </ul>
              </div>
            </ScrollMotionBox>
            <ScrollMotionBox delay={0.15}>
              <div className="card-3d h-full rounded-2xl bg-mendly-mint p-6">
                <h3 className="font-serif text-xl font-bold">Mendly Process</h3>
                <ul className="mt-4 space-y-2 text-sm text-mendly-ink">
                  <li>• Focused batches of qualified decision-makers</li>
                  <li>• Verified research briefs & problem-discovery drafts</li>
                  <li>• Human review + Sales Tracker follow-up discipline</li>
                  <li>• Insight Reports refining every batch</li>
                </ul>
              </div>
            </ScrollMotionBox>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 font-serif text-3xl font-bold">Workflow FAQs</h2>
          <FAQAccordion items={WORKFLOW_FAQS} />
        </div>
      </section>
    </div>
  );
}