import { HeroIntro } from "@/components/motion/HeroIntro";
import { IntroWords } from "@/components/motion/IntroWords";

export function ContactIntroSection() {
  return (
    <HeroIntro
      id="contact-intro"
      className="flex scroll-mt-section flex-col gap-6 py-8 md:py-section"
    >
      <h1 className="font-display text-hero text-ink md:text-display">
        <IntroWords>Contact</IntroWords>
      </h1>
      <p
        data-intro="text"
        className="font-display text-body text-ink-muted md:text-lead"
      >
        Tell me about your project or just say hello. I reply within 24 hours.
      </p>
    </HeroIntro>
  );
}
