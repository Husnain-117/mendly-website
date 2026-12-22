import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PRIMARY_CTA } from "@/data/mendly";
import StickyCardStack from "@/components/ui/StickyCardStack";

const SAMPLE_WORKFLOWS = [
  {
    title: "AI Front Desk & After-Hours Capture",
    context: "Service businesses losing evening calls and enquiries",
    workflow:
      "AI voice receptionist + website chat + missed-call text-back + booking calendar + CRM notes.",
    outcome:
      "Every after-hours caller receives an instant, approved response and lands on the next-day calendar.",
  },
  {
    title: "Research-Led B2B Outbound Batch",
    context: "Consultants & agencies tired of generic cold outreach",
    workflow:
      "ICP filtering + Prospect Research Engine brief + Outreach Assistant draft + human review + Sales Tracker.",
    outcome:
      "Teams replace hours of manual profile reading with verified, consultative conversation starters.",
  },
  {
    title: "Founder Engineering: AI Lead & Outreach Platform",
    context: "Production software built by Mendly founder Husnain Akram",
    workflow:
      "Multi-platform prospect enrichment with language models, personalized follow-up drafts, and multi-language UI.",
    outcome:
      "Demonstrates real engineering depth, custom portals, AI voice CRMs, and multi-tenant booking systems.",
  },
];

export default function CaseStudiesPage() {
  return (
    <div className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-mendly-gold">
            Case Studies & Proof
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold md:text-4xl">
            Proof Built on Context, Structure, and Human Review
          </h2>
        </div>

        <StickyCardStack>
          {SAMPLE_WORKFLOWS.map((w, idx) => (
            <div
              key={w.title}
              className="grid items-start gap-6 lg:grid-cols-3 lg:gap-10"
            >
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-mendly-gold">
                  CASE 0{idx + 1} • {w.context}
                </span>
                <h3 className="mt-2 font-serif text-2xl font-bold text-mendly-green">
                  {w.title}
                </h3>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-mendly-muted">
                  System Workflow
                </p>
                <p className="mt-2 text-sm leading-relaxed text-mendly-muted">
                  {w.workflow}
                </p>
              </div>

              <div className="rounded-xl bg-mendly-mint p-5">
                <p className="text-xs font-bold uppercase tracking-wide text-mendly-green">
                  Result
                </p>
                <p className="mt-2 text-sm leading-relaxed text-mendly-ink">
                  {w.outcome}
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
    </div>
  );
}