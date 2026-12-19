"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, Clock, User } from "lucide-react";
import type { BlogPost } from "@/lib/cms";
import { PRIMARY_CTA } from "@/data/mendly";

function BlogDetailContent() {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug;

  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    fetch("/api/blogs")
      .then((res) => res.json())
      .then((data) => {
        const list: BlogPost[] = Array.isArray(data.blogs) ? data.blogs : [];
        const found = list.find((b) => b.slug === slug) || null;
        setPost(found);
      })
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <section className="py-20">
        <div className="mx-auto max-w-3xl px-4 text-sm text-mendly-muted">
          Loading article...
        </div>
      </section>
    );
  }

  if (!post) {
    return (
      <section className="py-20">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h1 className="font-serif text-3xl font-bold text-mendly-green">
            Article not found
          </h1>
          <p className="mt-2 text-sm text-mendly-muted">
            This post may have been unpublished or moved.
          </p>
          <Link
            href="/blog"
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-mendly-green px-5 py-2.5 text-sm font-semibold text-white"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Blog
          </Link>
        </div>
      </section>
    );
  }

  const paragraphs = post.content
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <article className="py-14 md:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm font-semibold text-mendly-green hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to all articles
        </Link>

        <div className="mt-6">
          <span className="inline-block rounded-md bg-mendly-mint px-3 py-1 text-xs font-semibold text-mendly-green">
            {post.category}
          </span>
          <h1 className="mt-4 font-serif text-3xl font-bold leading-tight text-mendly-green md:text-5xl">
            {post.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-mendly-muted">
            {post.summary}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-5 border-y border-mendly-green/10 py-4 text-xs text-mendly-muted">
            <span className="inline-flex items-center gap-1.5">
              <User className="h-3.5 w-3.5 text-mendly-green" />
              {post.author}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-mendly-green" />
              {post.date}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-mendly-green" />
              {post.readTime}
            </span>
          </div>
        </div>

        <div className="mt-8 space-y-5 text-base leading-relaxed text-mendly-ink">
          {paragraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        <div className="mt-12 rounded-2xl bg-mendly-green p-8 text-mendly-cream">
          <p className="text-xs font-bold uppercase tracking-widest text-mendly-gold">
            Want this in your workflow?
          </p>
          <h2 className="mt-2 font-serif text-2xl font-bold text-white">
            Let’s map your biggest outbound bottleneck in 20 minutes.
          </h2>
          <Link
            href={PRIMARY_CTA.href}
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-mendly-gold px-5 py-2.5 text-sm font-bold text-mendly-green transition hover:opacity-95"
          >
            {PRIMARY_CTA.label}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function BlogDetailPage() {
  return (
    <Suspense
      fallback={
        <section className="py-20">
          <div className="mx-auto max-w-3xl px-4 text-sm text-mendly-muted">
            Loading article...
          </div>
        </section>
      }
    >
      <BlogDetailContent />
    </Suspense>
  );
}