import { ApproachSection } from "@/components/sections/ApproachSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { FooterSection } from "@/components/sections/FooterSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { NavSection } from "@/components/sections/NavSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { WorkSection } from "@/components/sections/WorkSection";

export default function Home() {
  return (
    <div className="relative isolate">
      <div
        aria-hidden="true"
        className="bg-grid pointer-events-none absolute inset-x-0 top-0 -z-10 h-screen"
      />
      <NavSection />
      <main className="mx-auto max-w-page px-4 md:px-8">
        <HeroSection />
        <WorkSection />
        <ServicesSection />
        <ProcessSection />
        <ApproachSection />
        <ExperienceSection />
        <ReviewsSection />
        <ContactSection />
      </main>
      <FooterSection />
    </div>
  );
}
