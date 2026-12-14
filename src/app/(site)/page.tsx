import type { Metadata } from "next";
import { AboutTeaserSection } from "@/components/sections/AboutTeaserSection";
import { ApproachSection } from "@/components/sections/ApproachSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { githubHref, linkedinHref } from "@/components/sections/links";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { WorkSection } from "@/components/sections/WorkSection";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

// Tells search engines who the site is about and which profiles are hers.
const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Tetiana Marienkova",
  jobTitle: "UI/UX Designer & Web Developer",
  url: "https://www.bytetiana.com/",
  sameAs: [linkedinHref, githubHref],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(person).replace(/</g, "\\u003c"),
        }}
      />
      <HeroSection />
      <WorkSection />
      <ServicesSection />
      <ProcessSection />
      <ReviewsSection />
      <ApproachSection />
      <AboutTeaserSection />
      <ContactSection />
    </>
  );
}
