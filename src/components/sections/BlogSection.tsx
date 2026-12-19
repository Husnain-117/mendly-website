"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import type { BlogPost } from "@/lib/cms";

export default function BlogSection() {
  const [blogs, setBlogs] = useState<BlogPost[]>([]);

  useEffect(() => {
    fetch("/api/blogs")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data.blogs)) setBlogs(data.blogs);
      })
      .catch(() => {});
  }, []);

  if (blogs.length === 0) return null;

  return (
    <section className="border-t border-hero-pine/10 bg-hero-cream py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-mendly-gold">
              <BookOpen className="h-3.5 w-3.5" />
              Mendly Blog & Insights
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-hero-pine md:text-4xl">
              Research-first outbound playbooks
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-mendly-muted">
              Practical guides on prospect research, qualification scorecards,
              and human-reviewed AI workflows.
            </p>
          </div>

          <Link
            href="/blog"
            className="inline-flex items-center gap-2 rounded-lg border border-hero-pine/20 bg-white px-4 py-2.5 text-sm font-semibold text-hero-pine transition hover:bg-hero-mint"
          >
            View All Articles
            <ArrowRight className="h-4 w-4 text-hero-forest" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {blogs.slice(0, 3).map((post) => (
            <article
              key={post.id}
              className="group flex flex-col justify-between rounded-2xl border border-hero-pine/12 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
            >
              <div>
                <div className="flex items-center justify-between text-xs">
                  <span className="rounded-md bg-hero-mint px-2.5 py-1 font-semibold text-hero-pine">
                    {post.category}
                  </span>
                  <span className="text-mendly-muted">{post.readTime}</span>
                </div>

                <h3 className="mt-4 font-serif text-xl font-bold leading-snug text-hero-pine group-hover:text-hero-forest">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h3>

                <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-mendly-muted">
                  {post.summary}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-hero-pine/10 pt-4 text-xs">
                <span className="text-mendly-muted">
                  {post.author} • {post.date}
                </span>
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1 font-semibold text-hero-pine hover:text-hero-forest"
                >
                  Read
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}