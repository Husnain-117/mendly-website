"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  CheckCircle2,
  FileText,
  Mail,
  Search,
  Send,
  ShieldCheck,
} from "lucide-react";
import { PRIMARY_CTA, SITE_INFO } from "@/data/mendly";
import MotionHero from "@/components/motion/MotionHero";
import MagneticButton from "@/components/motion/MagneticButton";

const FLOW_STEPS = [
  { label: "Research", desc: "Public profile & company context", icon: Search },
  { label: "AI Draft", desc: "Structured opener prepared", icon: FileText },
  { label: "Human Approval", desc: "Team checks facts & wording", icon: ShieldCheck },
  { label: "Send", desc: "Manual send with full control", icon: Send },
];

const SECTIONS = [
  {
    id: "data",
    menuLabel: "Data & Control",
    title: "How Mendly Handles Data & Keeps Humans in Control",
    body: "We analyze publicly available professional context and approved client business information. AI drafts are reviewed and approved by your team before sending, and outreach respects channel rules, consent, and opt-out requirements.",
  },
  {
    id: "privacy",
    menuLabel: "Privacy Policy",
    title: "Privacy Policy Overview",
    body: "We collect only the minimum data required to deliver agreed workflows, never fake reviews, hidden scraping, or unauthorized data sharing. Role-based permissions and secure sign-in protect client workspaces.",
  },
  {
    id: "terms",
    menuLabel: "Terms of Service",
    title: "Terms of Service Overview",
    body: "Every Mendly engagement is confirmed in a written scope covering deliverables, communication allowances, third-party usage fees, and approval checkpoints. Mendly measures system performance transparently without guaranteeing fixed revenue outcomes.",
  },
];

export default function TrustPrivacyPage() {
  const reduced = useReducedMotion();
  const [activeId, setActiveId] = useState("data");
  const [flowIdx, setFlowIdx] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const t = setInterval(() => setFlowIdx((p) => (p + 1) % FLOW_STEPS.length), 2000);
    return () => clearInterval(t);
  }, [reduced]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    SECTIONS.forEach((sec) => {
      const el = document.getElementById(sec.id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveId(sec.id);
        },
        { rootMargin: "-30% 0px -55% 0px", threshold: 0.1 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <div>
      <MotionHero
        badge="Trust, Privacy & Terms"
        titleWords={[
          "Responsible",
          "automation",
          "with",
          "humans",
          "firmly",
          "in",
          "control.",
        ]}
        highlightWords={["humans", "control."]}
        subtitle="Mendly is built around minimum-necessary data collection, channel compliance, role-based access, and human approval before customer communication."
        primaryCta={PRIMARY_CTA}
        secondaryCta={{ label: "Read Overview", href: "#data" }}
        marqueeItems={["Data Protection", "Human Approval", "Privacy Policy", "Terms of Service"]}
      />

      <section className="bg-mendly-mint py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-bold uppercase tracking-widest text-mendly-gold">
            Approval Workflow
          </p>
          <h2 className="mt-2 text-center font-serif text-2xl font-bold text-mendly-green md:text-3xl">
            How every message stays safe and reviewed
          </h2>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FLOW_STEPS.map((step, idx) => {
              const Icon = step.icon;
              const isActive = flowIdx === idx;
              return (
                <motion.div
                  key={step.label}
                  animate={
                    reduced
                      ? undefined
                      : { scale: isActive ? 1.03 : 1, opacity: isActive ? 1 : 0.8 }
                  }
                  transition={{ duration: 0.3 }}
                  className={`flex flex-col items-start rounded-2xl border p-5 transition-colors ${
                    isActive
                      ? "border-mendly-gold bg-hero-pine text-hero-cream shadow-md"
                      : "border-mendly-green/12 bg-white text-mendly-green"
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                        isActive
                          ? "bg-mendly-gold text-hero-pine"
                          : "bg-mendly-mint text-mendly-green"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="text-xs font-bold text-mendly-gold">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3
                    className={`mt-4 font-serif text-lg font-bold ${
                      isActive ? "text-white" : "text-mendly-green"
                    }`}
                  >
                    {step.label}
                  </h3>
                  <p
                    className={`mt-1 text-xs ${
                      isActive ? "text-hero-mint/85" : "text-mendly-muted"
                    }`}
                  >
                    {step.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-hero-cream py-20 lg:py-24">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[240px_1fr] lg:px-8">
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <p className="mb-3 text-xs font-bold uppercase tracking-widest text-mendly-muted">
              On This Page
            </p>
            <nav className="flex flex-row flex-wrap gap-2 lg:flex-col">
              {SECTIONS.map((sec) => {
                const isActive = activeId === sec.id;
                return (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    onClick={() => setActiveId(sec.id)}
                    className={`rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-hero-pine font-semibold text-hero-cream"
                        : "bg-white/80 text-mendly-green hover:bg-mendly-mint"
                    }`}
                  >
                    {sec.menuLabel}
                  </a>
                );
              })}
            </nav>
          </aside>

          <div className="space-y-8">
            {SECTIONS.map((sec) => (
              <div
                key={sec.id}
                id={sec.id}
                className="scroll-mt-24 rounded-2xl border border-mendly-green/12 bg-white p-7 sm:p-9"
              >
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-mendly-gold">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {sec.menuLabel}
                </span>
                <h2 className="mt-2 font-serif text-2xl font-bold text-mendly-green">
                  {sec.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-mendly-muted sm:text-base">
                  {sec.body}
                </p>
              </div>
            ))}

            <div className="rounded-2xl bg-mendly-mint p-8">
              <h2 className="font-serif text-2xl font-bold text-mendly-green">
                Questions About Privacy or Terms?
              </h2>
              <p className="mt-2 text-sm text-mendly-ink">
                Book a working conversation with our team or email our compliance
                contact directly.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <MagneticButton href={PRIMARY_CTA.href} variant="green">
                  {PRIMARY_CTA.label}
                </MagneticButton>
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-mendly-green underline"
                >
                  <Mail className="h-4 w-4" />
                  {SITE_INFO.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}