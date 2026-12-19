"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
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
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isHome = pathname === "/";

  const linkClass = (href: string) =>
    `relative whitespace-nowrap shrink-0 px-2.5 py-2 text-[13.5px] font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F4D3A]/30 rounded-md ${
      pathname === href
        ? "text-[#12352A] font-semibold after:absolute after:bottom-0.5 after:left-2.5 after:right-2.5 after:h-[1.5px] after:bg-[#1F4D3A]"
        : "text-[#12352A]/75 hover:text-[#12352A]"
    }`;

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled || !isHome || mobileOpen
          ? "border-b border-[#1F4D3A]/10 bg-[#FAF7F0]/92 backdrop-blur-md shadow-[0_1px_18px_-12px_rgba(18,53,42,0.22)]"
          : "border-b border-transparent bg-[#FAF7F0]/75 backdrop-blur-sm"
      }`}
    >
      <div className="site-container flex items-center justify-between gap-6 py-3 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center">
        {/* Mendly Real Logo — True Transparent PNG, Flush With Container Left Edge */}
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="flex shrink-0 items-center justify-self-start rounded-md py-0.5 transition-opacity duration-200 hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F4D3A]/30"
        >
          <Image
            src="/images/mendly-logo-transparent.png"
            alt="Mendly"
            width={742}
            height={195}
            className="block h-7 w-auto sm:h-8"
            priority
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center justify-self-center gap-3 lg:flex" aria-label="Main navigation">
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
                  className={`flex whitespace-nowrap shrink-0 items-center gap-1 rounded-md px-2.5 py-2 text-[13.5px] font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F4D3A]/30 ${
                    isGroupActive
                      ? "text-[#12352A] font-semibold"
                      : "text-[#12352A]/75 hover:text-[#12352A]"
                  }`}
                >
                  {group.label}
                  <ChevronDown className="h-3.5 w-3.5 text-[#1F4D3A]/60 transition-transform duration-200 group-hover:rotate-180" />
                </button>
                <div className="invisible absolute left-0 top-full pt-2.5 opacity-0 transition-all duration-200 ease-out group-hover:visible group-hover:opacity-100">
                  <div className="w-60 rounded-xl border border-[#1F4D3A]/12 bg-[#FAF7F0]/98 p-1.5 shadow-[0_18px_38px_-18px_rgba(18,53,42,0.28)] backdrop-blur-md">
                    {group.links.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={`block rounded-lg px-3.5 py-2.5 text-[13.5px] transition-colors duration-150 ${
                          pathname === item.href
                            ? "bg-[#E4F0E7] font-semibold text-[#12352A]"
                            : "text-[#12352A]/80 hover:bg-[#E4F0E7]/70 hover:text-[#12352A]"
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
        <div className="hidden shrink-0 items-center justify-self-end gap-2.5 lg:flex">
          <Link
            href="/login"
            className="whitespace-nowrap shrink-0 rounded-lg px-3.5 py-2 text-[13.5px] font-medium text-[#12352A]/85 transition-colors duration-200 hover:bg-[#E4F0E7]/65 hover:text-[#12352A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F4D3A]/30"
          >
            Log in
          </Link>
          <Link
            href={PRIMARY_CTA.href}
            className="group inline-flex whitespace-nowrap shrink-0 items-center gap-2 rounded-lg bg-[#12352A] px-4.5 py-2.5 text-[13.5px] font-semibold text-[#FAF7F0] shadow-[0_6px_18px_-10px_rgba(18,53,42,0.55)] transition-all duration-200 hover:-translate-y-px hover:bg-[#1F4D3A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F4D3A]/40"
          >
            {PRIMARY_CTA.label}
            <ArrowRight className="h-3.5 w-3.5 text-[#F2B84B] transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-[#12352A] transition hover:bg-[#E4F0E7]/70 lg:hidden"
          aria-label="Toggle Menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Responsive Drawer */}
      {mobileOpen && (
        <div className="max-h-[80vh] overflow-y-auto border-t border-[#1F4D3A]/10 bg-[#FAF7F0] px-4 py-5 shadow-lg lg:hidden">
          <div className="grid gap-5">
            {NAV_GROUPS.map((group) => (
              <div key={group.label}>
                <p className="mb-1.5 px-2 text-xs font-semibold tracking-wider text-[#1F4D3A]/60">
                  {group.label}
                </p>
                <div className="space-y-1">
                  {group.links.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex min-h-[44px] items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                        pathname === item.href
                          ? "bg-[#E4F0E7] font-semibold text-[#12352A]"
                          : "text-[#12352A]/85 hover:bg-[#E4F0E7]/70 hover:text-[#12352A]"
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
                className="flex min-h-[44px] items-center justify-center rounded-lg border border-[#1F4D3A]/20 bg-white/80 px-4 py-3 text-sm font-semibold text-[#12352A] transition hover:bg-[#E4F0E7]"
              >
                Log in
              </Link>
              <Link
                href={PRIMARY_CTA.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-[#12352A] px-4 py-3 text-sm font-semibold text-[#FAF7F0] transition hover:bg-[#1F4D3A]"
              >
                {PRIMARY_CTA.label}
                <ArrowRight className="h-4 w-4 text-[#F2B84B]" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}