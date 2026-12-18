"use client";

import { useState } from "react";
import Link from "next/link";
import { Lock, Mail, Eye, EyeOff, ArrowRight, CheckCircle2 } from "lucide-react";
import { PRIMARY_CTA, SITE_INFO } from "@/data/mendly";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [statusMessage, setStatusMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage(
      `Workspace verification sent for ${email}. Need workspace access? Book a Demo or email ${SITE_INFO.email}.`
    );
  };

  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto grid max-w-5xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        {/* Left: Mendly Workspace Info */}
        <div>
          <span className="inline-block rounded-full bg-mendly-mint px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-mendly-green">
            Mendly Client Workspace
          </span>
          <h1 className="mt-4 font-serif text-4xl font-bold leading-tight text-mendly-green">
            Sign in to your growth & research workspace.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-mendly-muted">
            Access your Prospect Research Briefs, Lead Qualification Scorecards,
            human-reviewed Outreach Drafts, and Sales Tracker in one place.
          </p>

          <div className="mt-8 space-y-3 rounded-2xl border border-mendly-green/15 bg-white p-6">
            <p className="text-xs font-bold uppercase tracking-wider text-mendly-gold">
              Security & Human Control
            </p>
            <ul className="space-y-2 text-sm text-mendly-ink">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-mendly-green" />
                Role-based workspace access
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-mendly-green" />
                Human review before any customer-facing message
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-mendly-green" />
                Protected client & lead records
              </li>
            </ul>
          </div>
        </div>

        {/* Right: Login Card */}
        <div className="card-3d rounded-3xl border border-mendly-green/15 bg-white p-8 shadow-lg">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-mendly-green text-mendly-gold">
              <Lock className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-serif text-2xl font-bold text-mendly-green">
                Workspace Log in
              </h2>
              <p className="text-xs text-mendly-muted">
                getmendlyai.com • KSA, UAE, Middle East & UK
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-mendly-ink">
                Work Email
              </label>
              <div className="relative mt-1">
                <Mail className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-mendly-muted" />
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full rounded-lg border border-mendly-green/20 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-mendly-green"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label className="block text-sm font-medium text-mendly-ink">
                  Password
                </label>
                <a
                  href={`mailto:${SITE_INFO.email}?subject=Mendly%20Workspace%20Password%20Reset`}
                  className="text-xs font-medium text-mendly-green hover:underline"
                >
                  Forgot password?
                </a>
              </div>
              <div className="relative mt-1">
                <input
                  required
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-lg border border-mendly-green/20 py-2.5 pl-4 pr-10 text-sm outline-none focus:border-mendly-green"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label="Toggle password visibility"
                  className="absolute right-3 top-2.5 text-mendly-muted hover:text-mendly-green"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-mendly-green py-3 text-sm font-semibold text-white transition hover:bg-mendly-green-dark"
            >
              Log in to Workspace
            </button>
          </form>

          {statusMessage && (
            <div className="mt-4 rounded-xl bg-mendly-mint p-3.5 text-xs leading-relaxed text-mendly-green">
              {statusMessage}
            </div>
          )}

          <div className="mt-6 border-t border-mendly-green/10 pt-5 text-center">
            <p className="text-xs text-mendly-muted">
              New to Mendly and want a workspace set up?
            </p>
            <Link
              href={PRIMARY_CTA.href}
              className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-mendly-green hover:underline"
            >
              {PRIMARY_CTA.label}
              <ArrowRight className="h-4 w-4 text-mendly-gold" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}