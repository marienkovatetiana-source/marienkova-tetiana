import portrait from "@/assets/portrait.jpg";
import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { HeroIntro } from "@/components/motion/HeroIntro";
import { IntroWords } from "@/components/motion/IntroWords";
import { PortraitCard } from "@/components/PortraitCard";

export function HeroSection() {
  return (
    <HeroIntro
      id="top"
      className="flex scroll-mt-section flex-col gap-8 py-8 md:py-section lg:flex-row lg:items-center"
    >
      <div className="flex flex-col items-start gap-6 lg:w-2/3">
        <div data-intro="label">
          <Badge>
            <span>
              <span className="whitespace-nowrap">UI/UX Designer</span>{" "}
              <span className="whitespace-nowrap">&amp; Web Developer</span>
            </span>
          </Badge>
        </div>
        <h1 className="font-display text-hero text-ink md:text-display">
          <IntroWords>
            I design and code interfaces that turn visitors into customers
          </IntroWords>
        </h1>
        <p
          data-intro="text"
          className="font-display text-body text-ink-muted md:text-lead"
        >
          From competitor research to live code, I build each interface around a
          company&apos;s strengths and a clear user path.
        </p>
        <div
          data-intro="actions"
          className="flex w-full flex-col gap-3 md:w-auto md:flex-row md:items-center"
        >
          <Button href="#contact" size="lg" arrow className="w-full md:w-auto">
            Let&apos;s work together
          </Button>
        </div>
      </div>
      <div data-intro="photo" className="w-full p-3 lg:w-1/3">
        <PortraitCard
          image={portrait}
          alt="Tetiana Marienkova, UI/UX designer and web developer"
          name="Tetiana Marienkova"
        />
      </div>
    </HeroIntro>
  );
}
