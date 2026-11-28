import { ApproachSection } from "@/components/sections/ApproachSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { FooterSection } from "@/components/sections/FooterSection";
import { GridField } from "@/components/sections/GridField";
import { HeroSection } from "@/components/sections/HeroSection";
import { NavSection } from "@/components/sections/NavSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { WorkSection } from "@/components/sections/WorkSection";

export default function Home() {
  return (
    <div className="relative isolate">
      <GridField />
      <NavSection />
      <main className="mx-auto max-w-page px-4 md:px-8">
        <HeroSection />
        <WorkSection />
        <ServicesSection />
        <ProcessSection />
        <ReviewsSection />
        <ApproachSection />
        <ContactSection />
      </main>
      <FooterSection />
    </div>
  );
}
