import Link from "next/link";
import { SITE_INFO, PRIMARY_CTA } from "@/data/mendly";

export default function Footer() {
  return (
    <footer className="bg-mendly-green-dark py-14 text-white/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2.5">
              <svg
                width="28"
                height="28"
                viewBox="0 0 36 36"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <rect width="36" height="36" rx="8" fill="#143628" />
                <path
                  d="M9 25V11L18 19L27 11V25"
                  stroke="#F7F5EE"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="18" cy="25" r="2.2" fill="#D9A438" />
              </svg>
              <span className="font-serif text-xl font-bold text-white">
                MENDLY
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-white/70">
              {SITE_INFO.tagline}
            </p>
            <p className="mt-3 text-xs text-mendly-gold">
              Serving Saudi Arabia, UAE, Middle East & UK
            </p>
            <div className="mt-4 flex gap-4 text-xs font-medium">
              <a
                href={SITE_INFO.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="hover:text-white"
              >
                LinkedIn
              </a>
              <a
                href={SITE_INFO.socials.instagram}
                target="_blank"
                rel="noreferrer"
                className="hover:text-white"
              >
                Instagram
              </a>
              <a
                href={SITE_INFO.socials.facebook}
                target="_blank"
                rel="noreferrer"
                className="hover:text-white"
              >
                Facebook
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-serif text-sm font-semibold uppercase tracking-wider text-white">
              Platform
            </h4>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link href="/products" className="hover:text-white">Products</Link></li>
              <li><Link href="/services" className="hover:text-white">Services</Link></li>
              <li><Link href="/how-it-works" className="hover:text-white">How It Works</Link></li>
              <li><Link href="/problems" className="hover:text-white">Problems We Solve</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-sm font-semibold uppercase tracking-wider text-white">
              Solutions & Proof
            </h4>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link href="/who-its-for" className="hover:text-white">Who It’s For</Link></li>
              <li><Link href="/why-mendly" className="hover:text-white">Why Mendly</Link></li>
              <li><Link href="/case-studies" className="hover:text-white">Case Studies</Link></li>
              <li><Link href="/insights" className="hover:text-white">Insights & Guides</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-sm font-semibold uppercase tracking-wider text-white">
              Contact & Legal
            </h4>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-white">About Mendly</Link></li>
              <li><Link href="/trust-privacy" className="hover:text-white">Trust, Privacy & Terms</Link></li>
              <li>
                <a href={`mailto:${SITE_INFO.email}`} className="hover:text-white">
                  {SITE_INFO.email}
                </a>
              </li>
              <li>
                <Link href={PRIMARY_CTA.href} className="text-mendly-gold hover:underline">
                  {PRIMARY_CTA.label}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/60 sm:flex-row">
          <p>© 2026 Mendly (getmendlyai.com). Founded by {SITE_INFO.founder}.</p>
          <p>Saudi Arabia • UAE • Middle East • United Kingdom</p>
        </div>
      </div>
    </footer>
  );
}