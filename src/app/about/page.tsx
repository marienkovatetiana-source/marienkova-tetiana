import { AboutExperienceSection } from "@/components/sections/AboutExperienceSection";
import { AboutHowSection } from "@/components/sections/AboutHowSection";
import { AboutIntroSection } from "@/components/sections/AboutIntroSection";
import { AboutLifeSection } from "@/components/sections/AboutLifeSection";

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
