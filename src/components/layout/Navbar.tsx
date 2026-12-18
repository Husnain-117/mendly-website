"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, ChevronDown, ArrowRight } from "lucide-react";
import { PRIMARY_CTA } from "@/data/mendly";

const NAV_GROUPS = [
  {
    label: "Platform",
    links: [
      { label: "Products Overview", href: "/products" },
      { label: "Services & Solutions", href: "/services" },
      { label: "How It Works", href: "/how-it-works" },
      { label: "Problems We Solve", href: "/problems" },
    ],
  },
  {
    label: "Who & Why",
    links: [
      { label: "Who It’s For", href: "/who-its-for" },
      { label: "Why Mendly", href: "/why-mendly" },
      { label: "Case Studies & Proof", href: "/case-studies" },
    ],
  },
  {
    label: "Company",
    links: [
      { label: "About Mendly", href: "/about" },
      { label: "Insights & Guides", href: "/insights" },
      { label: "Trust, Privacy & Terms", href: "/trust-privacy" },
    ],
  },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const linkClass = (href: string) =>
    `rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
      pathname === href
        ? "bg-mendly-mint text-mendly-green font-semibold"
        : "text-mendly-ink hover:bg-mendly-mint/80 hover:text-mendly-green"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-mendly-green/10 bg-mendly-cream/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Mendly SVG Logo */}
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-2.5 rounded-lg px-1.5 py-1 transition hover:bg-mendly-mint/60"
        >
          <svg
            width="34"
            height="34"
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
          <span className="font-serif text-2xl font-bold tracking-tight text-mendly-green">
            MENDLY
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1.5 lg:flex">
          <Link href="/products" className={linkClass("/products")}>
            Products
          </Link>
          <Link href="/services" className={linkClass("/services")}>
            Services
          </Link>
          <Link href="/how-it-works" className={linkClass("/how-it-works")}>
            How It Works
          </Link>

          {NAV_GROUPS.slice(1).map((group) => {
            const isGroupActive = group.links.some((l) => l.href === pathname);
            return (
              <div key={group.label} className="group relative">
                <button
                  type="button"
                  className={`flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    isGroupActive
                      ? "bg-mendly-mint text-mendly-green font-semibold"
                      : "text-mendly-ink hover:bg-mendly-mint/80 hover:text-mendly-green"
                  }`}
                >
                  {group.label}
                  <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180" />
                </button>
                <div className="invisible absolute left-0 top-full pt-2 opacity-0 transition-all duration-150 group-hover:visible group-hover:opacity-100">
                  <div className="w-60 rounded-xl border border-mendly-green/15 bg-white p-2 shadow-lg">
                    {group.links.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={`block rounded-lg px-3 py-2.5 text-sm transition-colors ${
                          pathname === item.href
                            ? "bg-mendly-mint font-semibold text-mendly-green"
                            : "text-mendly-ink hover:bg-mendly-mint hover:text-mendly-green"
                        }`}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}

          <Link href="/problems" className={linkClass("/problems")}>
            Problems
          </Link>
        </nav>

        {/* Desktop Login + Primary CTA */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/login"
            className="rounded-lg border border-mendly-green/25 bg-white px-4 py-2.5 text-sm font-semibold text-mendly-green transition hover:bg-mendly-mint"
          >
            Log in
          </Link>
          <Link
            href={PRIMARY_CTA.href}
            className="inline-flex items-center gap-2 rounded-lg bg-mendly-green px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-mendly-green-dark"
          >
            {PRIMARY_CTA.label}
            <ArrowRight className="h-4 w-4 text-mendly-gold" />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="rounded-lg p-2 text-mendly-green transition hover:bg-mendly-mint lg:hidden"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Responsive Drawer */}
      {mobileOpen && (
        <div className="max-h-[80vh] overflow-y-auto border-t border-mendly-green/10 bg-white px-4 py-5 shadow-md lg:hidden">
          <div className="grid gap-5">
            {NAV_GROUPS.map((group) => (
              <div key={group.label}>
                <p className="mb-1.5 px-2 text-xs font-bold uppercase tracking-wider text-mendly-muted">
                  {group.label}
                </p>
                <div className="space-y-1">
                  {group.links.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`block rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                        pathname === item.href
                          ? "bg-mendly-mint font-semibold text-mendly-green"
                          : "text-mendly-ink hover:bg-mendly-mint hover:text-mendly-green"
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}

            <div className="grid grid-cols-2 gap-3 pt-1">
              <Link
                href="/login"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center rounded-lg border border-mendly-green/25 bg-white px-4 py-3 text-sm font-semibold text-mendly-green transition hover:bg-mendly-mint"
              >
                Log in
              </Link>
              <Link
                href={PRIMARY_CTA.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-1.5 rounded-lg bg-mendly-green px-4 py-3 text-sm font-semibold text-white transition hover:bg-mendly-green-dark"
              >
                {PRIMARY_CTA.label}
                <ArrowRight className="h-4 w-4 text-mendly-gold" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}