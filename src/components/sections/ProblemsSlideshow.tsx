import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PROBLEMS, PRIMARY_CTA } from "@/data/mendly";

export default function ProblemsPage() {
  return (
    <div>
      <section className="border-b border-mendly-green/10 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-mendly-gold">
            Problems We Solve
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl font-bold md:text-5xl">
            Most businesses do not have a technology problem. They have a
            bottleneck problem.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-mendly-muted">
            Here are the six outbound and operational leaks Mendly is built to
            fix.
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
        <div className="mx-auto max-w-6xl space-y-6 px-4 sm:px-6 lg:px-8">
          {PROBLEMS.map((item, idx) => (
            <div
              key={item.problem}
              className="grid gap-6 card-3d rounded-2xl border border-mendly-green/15 bg-white p-6 md:grid-cols-3"
            >
              <div>
                <span className="text-xs font-bold text-mendly-gold">
                  PROBLEM 0{idx + 1}
                </span>
                <h2 className="mt-1 font-serif text-xl font-bold">
                  {item.problem}
                </h2>
              </div>
              <div>
                <p className="text-xs font-bold uppercase text-mendly-muted">
                  What It Costs You
                </p>
                <p className="mt-1 text-sm text-mendly-muted">{item.cost}</p>
              </div>
              <div className="rounded-xl bg-mendly-mint p-4">
                <p className="text-xs font-bold uppercase text-mendly-green">
                  How Mendly Fixes It
                </p>
                <p className="mt-1 text-sm text-mendly-ink">{item.solution}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}