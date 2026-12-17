import Hero3DVisual from "@/components/ui/Hero3DVisual";
import Link from "next/link";
import { ArrowRight, CheckCircle2, AlertCircle } from "lucide-react";
import {
  PRIMARY_CTA,
  SECONDARY_CTA,
  PROBLEMS,
  CORE_SERVICES,
  PRODUCTS,
  HOW_IT_WORKS_STEPS,
  AUDIENCES,
  DIFFERENTIATORS,
} from "@/data/mendly";

export default function HomePage() {
  return (
    <div>
      {/* 1. Hero Section */}
      <section className="overflow-hidden border-b border-mendly-green/10 bg-mendly-cream py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <span className="inline-block rounded-full bg-mendly-mint px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-mendly-green">
              Research-First Outbound • Saudi Arabia, UAE, Middle East & UK
            </span>
            <h1 className="mt-5 font-serif text-4xl font-bold leading-tight text-mendly-green sm:text-5xl md:text-6xl">
              We find your biggest bottleneck and mend it with AI.
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-mendly-muted md:text-xl">
              Mendly turns public prospect context, company details, and recent
              activity into structured research briefs and human-reviewed
              outreach—so your team starts genuine business conversations instead
              of sending generic cold blasts.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href={PRIMARY_CTA.href}
                className="inline-flex items-center gap-2 rounded-lg bg-mendly-green px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-mendly-green-dark"
              >
                {PRIMARY_CTA.label}
                <ArrowRight className="h-4 w-4 text-mendly-gold" />
              </Link>
              <Link
                href={SECONDARY_CTA.href}
                className="inline-flex items-center gap-2 rounded-lg border border-mendly-green/25 bg-white px-6 py-3.5 text-sm font-semibold text-mendly-green transition hover:bg-mendly-mint"
              >
                {SECONDARY_CTA.label}
              </Link>
            </div>
          </div>

          {/* Interactive 3D Visual */}
          <Hero3DVisual />
        </div>
      </section>

      {/* 2. Problems Mendly Solves */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-mendly-gold">
              Problems Mendly Solves
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold md:text-4xl">
              Most outbound fails before the first message is sent.
            </h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PROBLEMS.map((item) => (
              <div
                key={item.problem}
                className="rounded-2xl border border-mendly-green/10 bg-white p-6 shadow-xs"
              >
                <AlertCircle className="h-5 w-5 text-mendly-gold" />
                <h3 className="mt-3 font-serif text-xl font-semibold">
                  {item.problem}
                </h3>
                <p className="mt-2 text-sm text-mendly-muted">{item.cost}</p>
                <p className="mt-4 border-t border-mendly-green/10 pt-3 text-sm font-medium text-mendly-green">
                  Fix: {item.solution}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Core Offerings */}
      <section className="bg-mendly-mint/60 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-mendly-gold">
                Core Offerings
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold md:text-4xl">
                6 Products & 8 Connected Services
              </h2>
            </div>
            <div className="flex gap-3">
              <Link
                href="/products"
                className="text-sm font-semibold text-mendly-green underline"
              >
                Explore Products
              </Link>
              <Link
                href="/services"
                className="text-sm font-semibold text-mendly-green underline"
              >
                Explore Services
              </Link>
            </div>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {PRODUCTS.map((p) => (
              <div
                key={p.id}
                className="rounded-2xl border border-mendly-green/10 bg-white p-6"
              >
                <span className="rounded-md bg-mendly-mint px-2.5 py-1 text-xs font-semibold text-mendly-green">
                  {p.tag}
                </span>
                <h3 className="mt-3 font-serif text-xl font-semibold">
                  {p.name}
                </h3>
                <p className="mt-2 text-sm text-mendly-muted">{p.shortDesc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. How It Works */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-mendly-gold">
            How Mendly Works
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold md:text-4xl">
            Six steps from target definition to continuous improvement.
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {HOW_IT_WORKS_STEPS.map((s) => (
              <div
                key={s.step}
                className="rounded-2xl border border-mendly-green/15 bg-white p-6"
              >
                <span className="font-serif text-2xl font-bold text-mendly-gold">
                  {s.step}
                </span>
                <h3 className="mt-2 font-serif text-xl font-semibold">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm text-mendly-muted">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Day-to-Day Prospecting & Services Support */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-mendly-gold">
              Workflow & Operations Support
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold md:text-4xl">
              How Mendly supports daily prospecting & conversion
            </h2>
            <p className="mt-3 text-mendly-muted">
              Serving teams across Saudi Arabia, UAE, the wider Middle East, and
              the UK—our 8 services connect research, CRM pipelines, booking
              calendars, and conversation intelligence.
            </p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_SERVICES.map((srv) => (
              <Link
                key={srv.slug}
                href={`/services/${srv.slug}`}
                className="group rounded-xl border border-mendly-green/15 bg-mendly-cream p-5 transition hover:border-mendly-green"
              >
                <span className="text-xs font-bold text-mendly-gold">
                  {srv.number}
                </span>
                <h3 className="mt-1 font-serif text-lg font-semibold group-hover:underline">
                  {srv.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-mendly-muted">
                  {srv.shortDesc}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Who Mendly Is For */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-mendly-gold">
            Who Mendly Is For
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold md:text-4xl">
            Built for teams that win business through real conversations.
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {AUDIENCES.map((a) => (
              <div
                key={a.role}
                className="rounded-2xl border border-mendly-green/10 bg-white p-6"
              >
                <h3 className="font-serif text-xl font-bold">{a.role}</h3>
                <p className="mt-2 text-sm text-mendly-muted">{a.fit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. What Makes Mendly Different (5 Principles) */}
      <section className="bg-mendly-mint py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-mendly-gold">
            What Makes Mendly Different
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold md:text-4xl">
            5 Core Principles Behind Every Workflow
          </h2>
          <div className="mt-10 grid gap-5 md:grid-cols-5">
            {DIFFERENTIATORS.map((d, i) => (
              <div
                key={d.title}
                className="rounded-xl border border-mendly-green/10 bg-white p-5"
              >
                <CheckCircle2 className="h-5 w-5 text-mendly-green" />
                <p className="mt-2 text-xs font-bold text-mendly-gold">
                  0{i + 1}
                </p>
                <h3 className="mt-1 font-serif text-lg font-semibold">
                  {d.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-mendly-muted">
                  {d.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}