import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { PRIMARY_CTA, SITE_INFO } from "@/data/mendly";
import StickyCardStack from "@/components/ui/StickyCardStack";

const TRUST_SECTIONS = [
  {
    tag: "Data & Control",
    title: "How Mendly Handles Data & Keeps Humans in Control",
    body: "We analyze publicly available professional context and approved client business information. AI drafts are reviewed and approved by your team before sending, and outreach respects channel rules, consent, and opt-out requirements.",
  },
  {
    tag: "Privacy Policy",
    title: "Privacy Policy Overview",
    body: "We collect only the minimum data required to deliver agreed workflows—never fake reviews, hidden scraping, or unauthorized data sharing. Role-based permissions and secure sign-in protect client workspaces.",
  },
  {
    tag: "Terms of Service",
    title: "Terms of Service Overview",
    body: "Every Mendly engagement is confirmed in a written scope covering deliverables, communication allowances, third-party usage fees, and approval checkpoints. Mendly measures system performance transparently without guaranteeing fixed revenue outcomes.",
  },
];

export default function TrustPrivacyPage() {
  return (
    <div className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-mendly-gold">
            Trust, Privacy & Terms
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold md:text-4xl">
            Responsible automation with humans firmly in control.
          </h2>
        </div>

        <StickyCardStack>
          {TRUST_SECTIONS.map((item, idx) => (
            <div
              key={item.title}
              className="grid items-start gap-6 lg:grid-cols-[0.8fr_1.4fr] lg:gap-10"
            >
              <div>
                <span className="text-xs font-bold tracking-wider text-mendly-gold">
                  SECTION 0{idx + 1} • {item.tag.toUpperCase()}
                </span>
                <h3 className="mt-2 font-serif text-2xl font-bold text-mendly-green">
                  {item.title}
                </h3>
              </div>
              <p className="text-base leading-relaxed text-mendly-muted">
                {item.body}
              </p>
            </div>
          ))}
        </StickyCardStack>

        <div className="mx-auto mt-12 max-w-6xl rounded-2xl bg-mendly-mint p-8">
          <h2 className="font-serif text-2xl font-bold">
            Questions About Privacy or Terms?
          </h2>
          <p className="mt-2 text-sm text-mendly-ink">
            Book a working conversation with our team or email our compliance
            contact directly.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Link
              href={PRIMARY_CTA.href}
              className="inline-flex items-center gap-2 rounded-lg bg-mendly-green px-6 py-3 text-sm font-semibold text-white"
            >
              {PRIMARY_CTA.label}
              <ArrowRight className="h-4 w-4 text-mendly-gold" />
            </Link>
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
  );
}