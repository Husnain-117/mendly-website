"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search, BookOpen } from "lucide-react";
import type { BlogPost } from "@/lib/cms";

const CATEGORIES = ["All", "AI Workflows", "Outbound Strategy", "Operations & CRM"];

export default function BlogPage() {
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("/api/blogs")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data.blogs)) setBlogs(data.blogs);
      })
      .finally(() => setLoading(false));
  }, []);

  const filtered = blogs.filter((post) => {
    const matchesCat =
      activeCategory === "All" || post.category === activeCategory;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      post.title.toLowerCase().includes(q) ||
      post.summary.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  return (
    <div>
      <section className="border-b border-mendly-green/10 bg-hero-cream py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-mendly-gold">
            <BookOpen className="h-3.5 w-3.5" />
            Mendly Blog
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl font-bold text-mendly-green md:text-5xl">
            Insights, outbound strategy & AI growth playbooks.
          </h1>
          <p className="mt-4 max-w-2xl text-base text-mendly-muted">
            Actionable articles from our team serving founders and sales leaders
            across Saudi Arabia, UAE, the Middle East, and the UK.
          </p>

          <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap gap-2.5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-xl px-4 py-2 text-sm font-medium transition ${
                    activeCategory === cat
                      ? "bg-mendly-green text-white shadow-sm"
                      : "border border-mendly-green/15 bg-white text-mendly-ink hover:bg-mendly-mint"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
              <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-mendly-muted" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search articles..."
                className="w-full rounded-xl border border-mendly-green/15 bg-white py-2 pl-9 pr-4 text-sm outline-none focus:border-mendly-green"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {loading ? (
            <p className="text-sm text-mendly-muted">Loading articles...</p>
          ) : filtered.length === 0 ? (
            <div className="rounded-2xl border border-mendly-green/15 bg-white p-10 text-center">
              <p className="font-serif text-xl font-semibold text-mendly-green">
                No articles found
              </p>
              <p className="mt-2 text-sm text-mendly-muted">
                Try another category or publish a new blog post from the Admin
                dashboard.
              </p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((post) => (
                <article
                  key={post.id}
                  className="flex flex-col justify-between rounded-2xl border border-mendly-green/15 bg-white p-6 transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="rounded bg-mendly-mint px-2.5 py-1 font-semibold text-mendly-green">
                        {post.category}
                      </span>
                      <span className="text-mendly-muted">{post.readTime}</span>
                    </div>

                    <h2 className="mt-4 font-serif text-2xl font-bold leading-snug text-mendly-green">
                      <Link href={`/blog/${post.slug}`} className="hover:underline">
                        {post.title}
                      </Link>
                    </h2>

                    <p className="mt-2.5 text-sm leading-relaxed text-mendly-muted">
                      {post.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-mendly-green/10 pt-4 text-xs">
                    <span className="text-mendly-muted">
                      {post.author} • {post.date}
                    </span>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-1 font-semibold text-mendly-green hover:underline"
                    >
                      Read Article
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}