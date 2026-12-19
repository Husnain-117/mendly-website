"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PRIMARY_CTA } from "@/data/mendly";
import type { BlogPost } from "@/lib/cms";

const CATEGORIES = ["All", "AI Workflows", "Outbound Strategy", "Operations & CRM"];

export default function InsightsPage() {
  const [articles, setArticles] = useState<BlogPost[]>([]);
  const [active, setActive] = useState("All");

  useEffect(() => {
    fetch("/api/blogs")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data.blogs)) setArticles(data.blogs);
      })
      .catch(() => {});
  }, []);

  const filtered =
    active === "All"
      ? articles
      : articles.filter((a) => a.category === active);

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
                key={art.id}
                className="card-3d rounded-2xl border border-mendly-green/15 bg-white p-6"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="rounded bg-mendly-mint px-2.5 py-1 font-semibold text-mendly-green">
                    {art.category}
                  </span>
                  <span className="text-mendly-muted">{art.readTime}</span>
                </div>
                <h2 className="mt-4 font-serif text-2xl font-bold">
                  <Link href={`/blog/${art.slug}`} className="hover:underline">
                    {art.title}
                  </Link>
                </h2>
                <p className="mt-2 text-sm text-mendly-muted">{art.summary}</p>
                <Link
                  href={`/blog/${art.slug}`}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-mendly-green hover:underline"
                >
                  Read full guide <ArrowRight className="h-3.5 w-3.5" />
                </Link>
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