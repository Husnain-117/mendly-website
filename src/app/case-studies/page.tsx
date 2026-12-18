import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PRIMARY_CTA } from "@/data/mendly";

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
      "Demonstrates real engineering depth—custom portals, AI voice CRMs, and multi-tenant booking systems.",
  },
];

export default function CaseStudiesPage() {
  return (
    <div>
      <section className="border-b border-mendly-green/10 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-mendly-gold">
            Case Studies & Proof
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl font-bold md:text-5xl">
            Proof Built on Context, Structure, and Human Review
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-mendly-muted">
            Illustrative workflow breakdowns and production systems built by
            Mendly’s founder—presented honestly without inflated claims.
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

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            {SAMPLE_WORKFLOWS.map((w) => (
              <div
                key={w.title}
                className="card-3d rounded-2xl border border-mendly-green/15 bg-white p-6"
              >
                <p className="text-xs font-bold uppercase text-mendly-gold">
                  {w.context}
                </p>
                <h2 className="mt-2 font-serif text-2xl font-bold">{w.title}</h2>
                <p className="mt-3 text-sm text-mendly-muted">
                  <strong>System:</strong> {w.workflow}
                </p>
                <p className="mt-3 rounded-lg bg-mendly-mint p-3 text-sm text-mendly-green">
                  <strong>Result:</strong> {w.outcome}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}