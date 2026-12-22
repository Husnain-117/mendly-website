"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, BookOpen, Search } from "lucide-react";
import type { BlogPost } from "@/lib/cms";
import { PRIMARY_CTA } from "@/data/mendly";
import MotionHero from "@/components/motion/MotionHero";
import MotionCard3D from "@/components/motion/MotionCard3D";
import MagneticButton from "@/components/motion/MagneticButton";

export default function BlogPage() {
  const reduced = useReducedMotion();
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("/api/blogs", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data.blogs)) {
          setBlogs(data.blogs);
        } else {
          setBlogs([]);
        }
      })
      .catch(() => setBlogs([]))
      .finally(() => setLoading(false));
  }, []);

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(blogs.map((b) => b.category.trim()).filter(Boolean))
    );
    return ["All", ...unique];
  }, [blogs]);

  const effectiveCategory = categories.includes(activeCategory)
    ? activeCategory
    : "All";

  const filtered = blogs.filter((post) => {
    const matchesCat =
      effectiveCategory === "All" || post.category === effectiveCategory;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      post.title.toLowerCase().includes(q) ||
      post.summary.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  const featured = filtered[0];
  const rest = filtered.slice(1);

  return (
    <div>
      <MotionHero
        badge="Mendly Blog"
        titleWords={[
          "Insights,",
          "outbound",
          "strategy",
          "&",
          "AI",
          "growth",
          "playbooks.",
        ]}
        highlightWords={["outbound", "playbooks."]}
        subtitle="Actionable articles from our team serving founders and sales leaders across Saudi Arabia, UAE, the Middle East, and the UK."
        primaryCta={PRIMARY_CTA}
        secondaryCta={{ label: "Browse Articles", href: "#blog-articles" }}
        marqueeItems={
          categories.length > 1
            ? categories.slice(1)
            : ["Mendly Blog", "Research-First Insights"]
        }
      />

      <section id="blog-articles" className="bg-hero-cream py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="rounded-2xl border border-mendly-green/12 bg-white p-10 text-center text-sm text-mendly-muted">
              Loading articles...
            </div>
          ) : blogs.length === 0 ? (
            <div className="rounded-3xl border border-mendly-green/12 bg-white px-6 py-16 text-center shadow-xs">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-mendly-mint text-mendly-green">
                <BookOpen className="h-5 w-5" />
              </span>
              <h2 className="mt-4 font-serif text-2xl font-bold text-mendly-green">
                No articles yet. New insights are coming soon.
              </h2>
            </div>
          ) : (
            <>
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-mendly-green/12 bg-white p-1.5 shadow-2xs">
                  {categories.map((cat) => {
                    const isActive = effectiveCategory === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setActiveCategory(cat)}
                        className={`relative rounded-xl px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                          isActive
                            ? "text-hero-cream"
                            : "text-mendly-green/75 hover:text-mendly-green"
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="blog-filter-pill"
                            transition={{
                              type: "spring",
                              stiffness: 320,
                              damping: 28,
                            }}
                            className="absolute inset-0 rounded-xl bg-hero-pine"
                          />
                        )}
                        <span className="relative z-10">{cat}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="relative w-full md:w-72">
                  <Search className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-mendly-muted" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search articles..."
                    className="w-full rounded-xl border border-mendly-green/15 bg-white py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-mendly-gold"
                  />
                </div>
              </div>

              {!featured ? (
                <div className="mt-10 rounded-2xl border border-mendly-green/15 bg-white p-10 text-center">
                  <p className="font-serif text-xl font-bold text-mendly-green">
                    No matching articles
                  </p>
                  <p className="mt-2 text-sm text-mendly-muted">
                    Clear the search or select another category.
                  </p>
                </div>
              ) : (
                <div className="mt-10">
                  <MotionCard3D className="group bg-white p-6 sm:p-8">
                    <div className="grid items-center gap-8 lg:grid-cols-[0.95fr_1.05fr]">
                      <div className="overflow-hidden rounded-2xl border border-mendly-green/12 bg-hero-pine">
                        <div className="relative flex h-56 flex-col justify-between p-6 text-hero-cream transition-transform duration-500 ease-out group-hover:scale-105 sm:h-64">
                          <div
                            aria-hidden="true"
                            className="hero-dark-dots pointer-events-none absolute inset-0 opacity-80"
                          />
                          <span className="relative z-10 inline-flex w-fit items-center gap-1.5 rounded-full bg-mendly-gold px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-hero-pine">
                            <BookOpen className="h-3.5 w-3.5" />
                            Featured Playbook
                          </span>
                          <div className="relative z-10">
                            <p className="text-xs font-semibold uppercase tracking-widest text-mendly-gold">
                              {featured.category}
                            </p>
                            <p className="mt-1 font-serif text-xl font-bold text-white">
                              {featured.readTime}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div>
                        <div className="flex items-center gap-3 text-xs">
                          <span className="rounded bg-mendly-mint px-2.5 py-1 font-semibold text-mendly-green">
                            {featured.category}
                          </span>
                          <span className="text-mendly-muted">
                            {featured.author} • {featured.date}
                          </span>
                        </div>

                        <h2 className="mt-4 font-serif text-2xl font-bold leading-snug text-mendly-green md:text-3xl">
                          <Link
                            href={`/blog/${featured.slug}`}
                            className="hover:underline"
                          >
                            {featured.title}
                          </Link>
                        </h2>

                        <p className="mt-3 text-sm leading-relaxed text-mendly-muted sm:text-base">
                          {featured.summary}
                        </p>

                        <div className="mt-6">
                          <MagneticButton
                            href={`/blog/${featured.slug}`}
                            variant="green"
                          >
                            Read Featured Article
                          </MagneticButton>
                        </div>
                      </div>
                    </div>
                  </MotionCard3D>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {rest.length > 0 && (
        <section className="bg-mendly-mint py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="mb-8 font-serif text-2xl font-bold text-mendly-green md:text-3xl">
              More Guides & Strategy
            </h2>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {rest.map((post, idx) => (
                <motion.div
                  key={post.id}
                  initial={reduced ? false : { opacity: 0.9, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.4,
                    delay: reduced ? 0 : idx * 0.06,
                  }}
                  className="h-full"
                >
                  <MotionCard3D className="group h-full bg-white p-5">
                    <div className="flex h-full flex-col justify-between">
                      <div>
                        <div className="overflow-hidden rounded-xl border border-mendly-green/10 bg-hero-cream">
                          <div className="relative flex h-28 items-end justify-between p-4 transition-transform duration-500 ease-out group-hover:scale-105">
                            <span className="rounded bg-mendly-mint px-2.5 py-1 text-[11px] font-semibold text-mendly-green">
                              {post.category}
                            </span>
                            <span className="text-[11px] font-bold text-mendly-gold">
                              {post.readTime}
                            </span>
                          </div>
                        </div>

                        <h3 className="mt-4 font-serif text-xl font-bold leading-snug text-mendly-green">
                          <Link
                            href={`/blog/${post.slug}`}
                            className="hover:underline"
                          >
                            {post.title}
                          </Link>
                        </h3>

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
                          className="inline-flex items-center gap-1 font-bold text-mendly-green group-hover:text-mendly-gold"
                        >
                          Read
                          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                        </Link>
                      </div>
                    </div>
                  </MotionCard3D>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}