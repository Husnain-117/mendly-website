import Link from "next/link";
import HeroSection from "@/components/sections/HeroSection";
import ProblemsSlideshow from "@/components/sections/ProblemsSlideshow";
import HowItWorksSlider from "@/components/sections/HowItWorksSlider";
import ServicesBento from "@/components/sections/ServicesBento";
import WhoItsForPanels from "@/components/sections/WhoItsForPanels";
import StickyReveal from "@/components/ui/StickyReveal";
import {
  StickyWorkflowSection,
  StickyStackHubs,
  AutoSliderCarousel,
} from "@/components/sections/VoycStyleShowcase";
import { PRODUCTS } from "@/data/mendly";

export default function HomePage() {
  return (
    <div>
      {/* 1 & 2. Sticky Hero Curtain Reveal -> Problems We Solve rises over it */}
      <StickyReveal
        pinned={<HeroSection />}
        incoming={<ProblemsSlideshow />}
      />

      {/* Outgoing curtain rising smoothly over stuck final Problem card */}
      <div className="relative z-20 rounded-t-[24px] bg-[#F8F5EE] shadow-[0_-24px_60px_rgba(10,30,22,0.18)] md:rounded-t-[32px] lg:-mt-[100svh]">
        {/* Voyc-Style Sticky Split-Scroll Workflow */}
        <StickyWorkflowSection />

        {/* 3. Core Offerings */}
        <section className="bg-mendly-mint/60 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-mendly-gold">
                  Core Offerings
                </p>
                <h2 className="mt-2 font-serif text-3xl font-bold md:text-4xl">
                  6 Products & 8 Connected Services
                </h2>
              </div>
              <div className="flex gap-3">
                <Link
                  href="/products"
                  className="text-sm font-semibold text-mendly-green underline"
                >
                  Explore Products
                </Link>
                <Link
                  href="/services"
                  className="text-sm font-semibold text-mendly-green underline"
                >
                  Explore Services
                </Link>
              </div>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {PRODUCTS.map((p) => (
                <div
                  key={p.id}
                  className="card-3d rounded-2xl border border-mendly-green/10 bg-white p-6"
                >
                  <span className="rounded-md bg-mendly-mint px-2.5 py-1 text-xs font-semibold text-mendly-green">
                    {p.tag}
                  </span>
                  <h3 className="mt-3 font-serif text-xl font-semibold">
                    {p.name}
                  </h3>
                  <p className="mt-2 text-sm text-mendly-muted">{p.shortDesc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Voyc-Style Sticky Stacking Hub Bands */}
        <StickyStackHubs />

        {/* 4. How Mendly Works — Premium Voyc-Style Carousel */}
        <HowItWorksSlider />
      </div>

      {/* 5. Workflow & Operations Support — 4-Column Bento Grid */}
      <ServicesBento />

      {/* 6. Who Mendly Is For — Dark Expanding Panels / Mobile Accordion */}
      <div className="bg-[#F8F5EE] px-0 sm:px-0">
        <WhoItsForPanels />
      </div>

      {/* 7. What Makes Mendly Different (Auto-Sliding Voyc-Style Carousel) */}
      <AutoSliderCarousel />
    </div>
  );
}