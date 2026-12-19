"use client";

/**
 * Hero Trust Strip — moved verbatim from the standalone below-hero marquee band
 * into the bottom edge of the hero section.
 *
 * Exact existing items, order, and wording preserved.
 * Adjust marquee loop duration via `--trust-marquee-duration` in globals.css.
 */
const TRUST_ITEMS = [
  "Founders",
  "Sales Leaders",
  "BD Teams",
  "Agencies",
  "Consultants",
  "Service Providers",
  "Saudi Arabia",
  "UAE",
  "Middle East (GCC)",
  "United Kingdom",
];

// Repeated twice per half-track so the strip always fills ultra-wide displays (2560px+)
const HALF_TRACK_ITEMS = [...TRUST_ITEMS, ...TRUST_ITEMS];

export default function HeroTrustStrip() {
  return (
    <section
      aria-label="Founders, sales teams, and regions Mendly serves"
      className="hero-trust-strip hero-trust-enter w-full shrink-0 border-t border-white/[0.08] pt-6 pb-8"
    >
      <div className="site-container">
        <div
          className="hero-trust-viewport relative w-full overflow-hidden"
          tabIndex={0}
        >
          {/* Animated seamless marquee track (CSS transform only, pauses on hover/focus) */}
          <div className="hero-trust-track flex w-max flex-nowrap items-center">
            <ul className="flex shrink-0 flex-nowrap items-center gap-14 pr-14 sm:gap-16 sm:pr-16">
              {HALF_TRACK_ITEMS.map((label, idx) => (
                <li
                  key={`a-${label}-${idx}`}
                  aria-hidden={idx >= TRUST_ITEMS.length ? "true" : undefined}
                  className="flex shrink-0 items-center gap-3 whitespace-nowrap text-[14px] font-medium tracking-[0.02em] text-[#F3EEE2]/58 transition-colors duration-200 hover:text-[#F3EEE2]"
                >
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-current opacity-60"
                  />
                  <span>{label}</span>
                </li>
              ))}
            </ul>

            {/* Identical second half for seamless translateX(0) -> translateX(-50%) loop */}
            <ul
              aria-hidden="true"
              className="hero-trust-duplicate flex shrink-0 flex-nowrap items-center gap-14 pr-14 sm:gap-16 sm:pr-16"
            >
              {HALF_TRACK_ITEMS.map((label, idx) => (
                <li
                  key={`b-${label}-${idx}`}
                  className="flex shrink-0 items-center gap-3 whitespace-nowrap text-[14px] font-medium tracking-[0.02em] text-[#F3EEE2]/58 transition-colors duration-200 hover:text-[#F3EEE2]"
                >
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-current opacity-60" />
                  <span>{label}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Static centered wrap fallback for prefers-reduced-motion */}
          <ul className="hero-trust-static hidden flex-wrap items-center justify-center gap-x-10 gap-y-3">
            {TRUST_ITEMS.map((label) => (
              <li
                key={`static-${label}`}
                className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-[14px] font-medium tracking-[0.02em] text-[#F3EEE2]/58 transition-colors duration-200 hover:text-[#F3EEE2]"
              >
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-current opacity-60"
                />
                <span>{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
