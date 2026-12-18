import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { PRIMARY_CTA, SITE_INFO } from "@/data/mendly";

export default function TrustPrivacyPage() {
  return (
    <div>
      <section className="border-b border-mendly-green/10 py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-mendly-gold">
            Trust, Privacy & Terms
          </p>
          <h1 className="mt-3 font-serif text-4xl font-bold md:text-5xl">
            Responsible automation with humans firmly in control.
          </h1>
          <p className="mt-5 text-lg text-mendly-muted">
            Mendly is built around minimum-necessary data collection, channel
            compliance, role-based access, and human approval before customer
            communication.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-4xl space-y-8 px-4 sm:px-6 lg:px-8">
          <div className="card-3d rounded-2xl border border-mendly-green/15 bg-white p-6">
            <h2 className="font-serif text-2xl font-bold">
              How Mendly Handles Data & Keeps Humans in Control
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-mendly-muted">
              We analyze publicly available professional context and approved
              client business information. AI drafts are reviewed and approved by
              your team before sending, and outreach respects channel rules,
              consent, and opt-out requirements.
            </p>
          </div>

          <div className="card-3d rounded-2xl border border-mendly-green/15 bg-white p-6">
            <h2 className="font-serif text-2xl font-bold">
              Privacy Policy Overview
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-mendly-muted">
              We collect only the minimum data required to deliver agreed
              workflows—never fake reviews, hidden scraping, or unauthorized
              data sharing. Role-based permissions and secure sign-in protect
              client workspaces.
            </p>
          </div>

          <div className="card-3d rounded-2xl border border-mendly-green/15 bg-white p-6">
            <h2 className="font-serif text-2xl font-bold">
              Terms of Service Overview
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-mendly-muted">
              Every Mendly engagement is confirmed in a written scope covering
              deliverables, communication allowances, third-party usage fees,
              and approval checkpoints. Mendly measures system performance
              transparently without guaranteeing fixed revenue outcomes.
            </p>
          </div>

          <div className="rounded-2xl bg-mendly-mint p-8">
            <h2 className="font-serif text-2xl font-bold">
              Questions About Privacy or Terms?
            </h2>
            <p className="mt-2 text-sm text-mendly-ink">
              Book a working conversation with our team or email our compliance
              contact directly.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Link
                href={PRIMARY_CTA.href}
                className="inline-flex items-center gap-2 rounded-lg bg-mendly-green px-6 py-3 text-sm font-semibold text-white"
              >
                {PRIMARY_CTA.label}
                <ArrowRight className="h-4 w-4 text-mendly-gold" />
              </Link>
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-mendly-green underline"
              >
                <Mail className="h-4 w-4" />
                {SITE_INFO.email}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}