import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AUDIENCES, PRIMARY_CTA } from "@/data/mendly";

export default function WhoItsForPage() {
  return (
    <div>
      <section className="border-b border-mendly-green/10 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-mendly-gold">
            Who It’s For
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl font-bold md:text-5xl">
            Built for teams that rely on thoughtful outbound—not mass spam.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-mendly-muted">
            Designed for founders, sales leaders, BD teams, agencies,
            consultants, and service providers using LinkedIn and multi-channel
            outreach.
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
          <h2 className="font-serif text-3xl font-bold">
            Audience Breakdown & Supporting Tools
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {AUDIENCES.map((a) => (
              <div
                key={a.role}
                className="flex flex-col justify-between card-3d rounded-2xl border border-mendly-green/15 bg-white p-6"
              >
                <div>
                  <h3 className="font-serif text-2xl font-bold">{a.role}</h3>
                  <p className="mt-3 text-sm text-mendly-muted">
                    <strong className="text-mendly-ink">Bottleneck:</strong>{" "}
                    {a.pain}
                  </p>
                  <p className="mt-2 text-sm text-mendly-green">
                    <strong>How Mendly fits:</strong> {a.fit}
                  </p>
                </div>
                <div className="mt-5 flex flex-wrap gap-2 border-t border-mendly-green/10 pt-4">
                  {a.tools.map((t) => (
                    <span
                      key={t}
                      className="rounded-md bg-mendly-mint px-2.5 py-1 text-xs font-medium text-mendly-green"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-mendly-mint py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold">
            Why Quality & Human Control Matter on LinkedIn & Multi-Channel
          </h2>
          <p className="mt-4 leading-relaxed text-mendly-ink">
            Senior decision-makers spot automated templates immediately. Mendly
            fits seamlessly into LinkedIn, email, and CRM workflows by keeping
            batches focused, verifying every prospect detail, and ensuring a
            human reviews each message before sending.
          </p>
        </div>
      </section>
    </div>
  );
}