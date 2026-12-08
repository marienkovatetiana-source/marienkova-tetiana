import type { Metadata } from "next";
import { AboutExperienceSection } from "@/components/sections/AboutExperienceSection";
import { AboutHowSection } from "@/components/sections/AboutHowSection";
import { AboutIntroSection } from "@/components/sections/AboutIntroSection";
import { AboutLifeSection } from "@/components/sections/AboutLifeSection";

export const metadata: Metadata = {
  title: "About — UI/UX Designer | Tetiana Marienkova",
  description:
    "About Tetiana Marienkova, a UI/UX designer and web developer in Lithuania: background, experience, way of working and resume.",
  alternates: { canonical: "/about" },
};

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
