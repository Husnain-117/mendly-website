"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search, BookOpen } from "lucide-react";
import type { BlogPost } from "@/lib/cms";
import StickyCardStack from "@/components/ui/StickyCardStack";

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
            <StickyCardStack key={`${activeCategory}-${search}`}>
              {filtered.map((post, idx) => (
                <div
                  key={post.id}
                  className="grid items-center gap-6 lg:grid-cols-[1.2fr_1fr_auto] lg:gap-10"
                >
                  <div>
                    <div className="flex items-center gap-2.5 text-xs">
                      <span className="font-bold tracking-wider text-mendly-gold">
                        ARTICLE {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="rounded bg-mendly-mint px-2.5 py-0.5 font-semibold text-mendly-green">
                        {post.category}
                      </span>
                    </div>
                    <h2 className="mt-2 font-serif text-2xl font-bold leading-snug text-mendly-green">
                      <Link href={`/blog/${post.slug}`} className="hover:underline">
                        {post.title}
                      </Link>
                    </h2>
                  </div>

                  <div>
                    <p className="text-sm leading-relaxed text-mendly-muted">
                      {post.summary}
                    </p>
                    <p className="mt-3 text-xs text-mendly-muted">
                      {post.author} • {post.date} • {post.readTime}
                    </p>
                  </div>

                  <div>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-2 rounded-lg bg-mendly-green px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-hero-forest"
                    >
                      Read Article
                      <ArrowRight className="h-3.5 w-3.5 text-mendly-gold" />
                    </Link>
                  </div>
                </div>
              ))}
            </StickyCardStack>
          )}
        </div>
      </section>
    </div>
  );
}