"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PRIMARY_CTA } from "@/data/mendly";

const ARTICLES = [
  {
    title: "AI Workflow Guide: From Raw Profile to Reviewed Opener",
    category: "AI Workflows",
    readTime: "5 min read",
    summary:
      "How AI extracts verified public context, scores lead fit, and prepares a consultative draft while keeping a human in full control.",
  },
  {
    title: "Why Small Batches Outperform 1,000-Lead Cold Blasts",
    category: "Outbound Strategy",
    readTime: "4 min read",
    summary:
      "How batch-by-batch prospecting improves reply quality, protects domain/profile trust, and reveals real market signals.",
  },
  {
    title: "Listen. Map. Mend. Test. Improve. — Our Delivery Playbook",
    category: "Operations & CRM",
    readTime: "6 min read",
    summary:
      "Why fixing one operational bottleneck at a time beats buying oversized software your team refuses to use.",
  },
  {
    title: "Problem-Discovery Messaging: Ask Before You Pitch",
    category: "Outbound Strategy",
    readTime: "4 min read",
    summary:
      "Practical examples of opening LinkedIn and email conversations around real business bottlenecks.",
  },
];

const CATEGORIES = ["All", "AI Workflows", "Outbound Strategy", "Operations & CRM"];

export default function InsightsPage() {
  const [active, setActive] = useState("All");
  const filtered =
    active === "All"
      ? ARTICLES
      : ARTICLES.filter((a) => a.category === active);

  return (
    <div>
      <section className="border-b border-mendly-green/10 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-mendly-gold">
            Insights & AI Workflow Guides
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl font-bold md:text-5xl">
            Practical playbooks for research-led growth & AI workflows.
          </h1>

          {/* 4 Auto-Moving Options */}
          <div className="mt-8 inline-flex flex-wrap gap-3">
            {CATEGORIES.map((cat, idx) => {
              const isActive = active === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActive(cat)}
                  style={{ animationDelay: `${idx * 0.35}s` }}
                  className={`pill-wave-auto rounded-xl px-4 py-2.5 text-sm font-medium shadow-xs transition-colors ${
                    isActive
                      ? "bg-mendly-green text-white shadow-md"
                      : "bg-white text-mendly-ink hover:bg-mendly-mint hover:text-mendly-green"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div key={active} className="grid gap-6 md:grid-cols-2">
            {filtered.map((art) => (
              <article
                key={art.title}
                className="card-3d card-3d rounded-2xl border border-mendly-green/15 bg-white p-6"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="rounded bg-mendly-mint px-2.5 py-1 font-semibold text-mendly-green">
                    {art.category}
                  </span>
                  <span className="text-mendly-muted">{art.readTime}</span>
                </div>
                <h2 className="mt-4 font-serif text-2xl font-bold">
                  {art.title}
                </h2>
                <p className="mt-2 text-sm text-mendly-muted">{art.summary}</p>
              </article>
            ))}
          </div>

          <div className="card-3d mt-14 rounded-2xl bg-mendly-mint p-8">
            <p className="text-xs font-bold uppercase text-mendly-green">
              Start Here — Evergreen Step-by-Step Guide
            </p>
            <h3 className="mt-2 font-serif text-2xl font-bold">
              New to research-led outbound? Start with our 6-step workflow.
            </h3>
            <div className="mt-5 flex flex-wrap gap-4">
              <Link
                href="/how-it-works"
                className="inline-flex items-center gap-2 rounded-lg bg-mendly-green px-5 py-2.5 text-sm font-semibold text-white"
              >
                Read the 6-Step Guide <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={PRIMARY_CTA.href}
                className="inline-flex items-center gap-2 rounded-lg border border-mendly-green px-5 py-2.5 text-sm font-semibold text-mendly-green"
              >
                {PRIMARY_CTA.label}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}