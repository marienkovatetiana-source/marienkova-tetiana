import portrait from "@/assets/portrait.webp";
import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { PortraitCard } from "@/components/PortraitCard";
import { resumeHref } from "./links";

export function HeroSection() {
  return (
    <section
      id="top"
      className="flex scroll-mt-section flex-col gap-8 py-8 md:py-section lg:flex-row lg:items-center"
    >
      <div className="flex flex-col items-start gap-6 lg:w-2/3">
        <Badge>
          <span>
            <span className="whitespace-nowrap">UI/UX Designer</span>{" "}
            <span className="whitespace-nowrap">
              &amp; Front-end Developer
            </span>
          </span>
        </Badge>
        <h1 className="font-display text-heading text-ink md:text-display">
          I design and code websites for businesses starting from zero
        </h1>
        <p className="font-display text-body text-ink-muted md:text-lead">
          From competitor research to live code, I build multi-page sites that
          turn a company&apos;s strengths into a clear user path.
        </p>
        <div className="flex w-full flex-col gap-3 md:w-auto md:flex-row md:items-center">
          <Button href="#contact" size="lg" arrow className="w-full md:w-auto">
            Contact me about a role
          </Button>
          <Button
            href={resumeHref}
            variant="secondary"
            size="lg"
            className="w-full md:w-auto"
          >
            Resume
          </Button>
        </div>
      </div>
      <div className="w-full p-3 lg:w-1/3">
        <PortraitCard
          image={portrait}
          alt="Tetiana Marienkova, UI/UX designer and front-end developer"
          name="Tetiana Marienkova"
        />
      </div>
    </section>
  );
}
