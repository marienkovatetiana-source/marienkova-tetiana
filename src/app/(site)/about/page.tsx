import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { AboutExperienceSection } from "@/components/sections/AboutExperienceSection";
import { AboutHowSection } from "@/components/sections/AboutHowSection";
import { AboutIntroSection } from "@/components/sections/AboutIntroSection";
import { AboutLifeSection } from "@/components/sections/AboutLifeSection";

export const metadata: Metadata = pageMetadata({
  title: "About — UI/UX Designer",
  description:
    "About Tetiana Marienkova, a UI/UX designer and web developer in Lithuania: background, experience, way of working and resume.",
  path: "/about",
});

export default function About() {
  return (
    <>
      <AboutIntroSection />
      <AboutLifeSection />
      <AboutHowSection />
      <AboutExperienceSection />
    </>
  );
}
