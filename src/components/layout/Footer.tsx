import Link from "next/link";
import Image from "next/image";
import { SITE_INFO, PRIMARY_CTA } from "@/data/mendly";

export default function Footer() {
  return (
    <footer className="bg-mendly-green text-mendly-cream">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          {/* Brand Column */}
          <div>
            <Link
              href="/"
              className="inline-flex h-11 w-34 items-center justify-center overflow-hidden rounded-xl bg-mendly-cream px-2"
            >
              <Image
                src="/logo.jpg"
                alt="Mendly"
                width={136}
                height={136}
                className="h-full w-full object-cover object-center"
              />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-mendly-cream/80">
              {SITE_INFO.tagline}
            </p>
            <p className="mt-3 text-xs font-medium text-mendly-gold">
              Serving Saudi Arabia, UAE, Middle East & UK
            </p>
            <div className="mt-5 flex flex-wrap gap-3 text-xs">
              <a
                href={SITE_INFO.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md bg-white/10 px-3 py-1.5 hover:bg-white/20"
              >
                LinkedIn
              </a>
              <a
                href={SITE_INFO.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md bg-white/10 px-3 py-1.5 hover:bg-white/20"
              >
                Instagram
              </a>
              <a
                href={SITE_INFO.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md bg-white/10 px-3 py-1.5 hover:bg-white/20"
              >
                Facebook
              </a>
            </div>
          </div>

          {/* Platform */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-mendly-gold">
              Platform
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-mendly-cream/85">
              <li><Link href="/products" className="hover:text-white">Products</Link></li>
              <li><Link href="/services" className="hover:text-white">Services</Link></li>
              <li><Link href="/how-it-works" className="hover:text-white">How It Works</Link></li>
              <li><Link href="/problems" className="hover:text-white">Problems We Solve</Link></li>
            </ul>
          </div>

          {/* Solutions & Proof */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-mendly-gold">
              Solutions & Proof
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-mendly-cream/85">
              <li><Link href="/who-its-for" className="hover:text-white">Who It’s For</Link></li>
              <li><Link href="/why-mendly" className="hover:text-white">Why Mendly</Link></li>
              <li><Link href="/case-studies" className="hover:text-white">Case Studies</Link></li>
              <li><Link href="/insights" className="hover:text-white">Insights & Guides</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-mendly-gold">
              Contact & Legal
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-mendly-cream/85">
              <li><Link href="/about" className="hover:text-white">About Mendly</Link></li>
              <li><Link href="/trust-privacy" className="hover:text-white">Trust, Privacy & Terms</Link></li>
              <li>
                <a href={`mailto:${SITE_INFO.email}`} className="hover:text-white">
                  {SITE_INFO.email}
                </a>
              </li>
              <li>
                <Link href={PRIMARY_CTA.href} className="font-semibold text-mendly-gold hover:underline">
                  {PRIMARY_CTA.label}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6 text-xs text-mendly-cream/70">
          <p>
            © 2026 Mendly (getmendlyai.com). Founded by {SITE_INFO.founder}.
          </p>
          <p>Saudi Arabia • UAE • Middle East • United Kingdom</p>
        </div>
      </div>
    </footer>
  );
}