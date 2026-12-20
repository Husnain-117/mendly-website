import HeroSection from "@/components/sections/HeroSection";
import ProblemsSlideshow from "@/components/sections/ProblemsSlideshow";
import OutreachToolkitSection from "@/components/sections/OutreachToolkitSection";
import HowItWorksSlider from "@/components/sections/HowItWorksSlider";
import ServicesBento from "@/components/sections/ServicesBento";
import BlogSection from "@/components/sections/BlogSection";
import StickyReveal from "@/components/ui/StickyReveal";
import {
  StickyWorkflowSection,
  StickyStackHubs,
  AutoSliderCarousel,
} from "@/components/sections/VoycStyleShowcase";

export default function HomePage() {
  return (
    <div>
      <StickyReveal
        pinned={<HeroSection />}
        incoming={<ProblemsSlideshow />}
      />

      <div className="relative z-20 rounded-t-[24px] bg-[#F8F5EE] shadow-[0_-24px_60px_rgba(10,30,22,0.18)] md:rounded-t-[32px] lg:-mt-[100svh]">
        <StickyWorkflowSection />

        <OutreachToolkitSection />

        <StickyStackHubs />
        <HowItWorksSlider />
      </div>

      <ServicesBento />

      {/* Blog Section */}
      <BlogSection />

      <AutoSliderCarousel />
    </div>
  );
}