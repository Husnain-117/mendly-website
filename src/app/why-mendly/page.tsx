import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DIFFERENTIATORS, PRIMARY_CTA } from "@/data/mendly";

export default function WhyMendlyPage() {
  return (
    <div>
      <section className="border-b border-mendly-green/10 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-mendly-gold">
            Why Choose Mendly
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl font-bold md:text-5xl">
            Why Research-First Outbound Wins Every Time
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-mendly-muted">
            Sending 1,000 generic messages burns your market. Understanding 25
            right buyers builds real pipeline.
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
            Mendly’s 5 Core Differentiators
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {DIFFERENTIATORS.map((d, i) => (
              <div
                key={d.title}
                className="card-3d rounded-2xl border border-mendly-green/15 bg-white p-6"
              >
                <span className="text-xs font-bold text-mendly-gold">
                  0{i + 1}
                </span>
                <h3 className="mt-2 font-serif text-xl font-bold">{d.title}</h3>
                <p className="mt-2 text-sm text-mendly-muted">{d.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-mendly-mint py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold">
            Spray-and-Pray vs. Mendly’s System
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl bg-white p-6">
              <h3 className="font-serif text-xl font-bold">Spray-and-Pray</h3>
              <ul className="mt-4 space-y-2 text-sm text-mendly-muted">
                <li>• Immediate pitch in message #1</li>
                <li>• Unverified titles and stale data</li>
                <li>• Fully automated blasts that get ignored</li>
                <li>• Short-term volume, zero repeatability</li>
              </ul>
            </div>
            <div className="rounded-2xl bg-mendly-green p-6 text-white">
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
          </div>
        </div>
      </section>
    </div>
  );
}