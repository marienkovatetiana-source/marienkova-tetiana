import { Button } from "@/components/Button";
import { liveSiteHref } from "./CaseHero";
import { Reveal } from "../Reveal";

export function CaseNight() {
  return (
    <section id="case-night" className="pb-section">
      <Reveal className="surface-night flex flex-col gap-8 rounded-card p-8 lg:flex-row lg:items-end lg:justify-between">
        <p className="max-w-3xl font-display text-section text-ink md:text-display">
          I designed it and coded it, so the coded site matches the Figma file.
        </p>
        <Button
          href={liveSiteHref}
          target="_blank"
          rel="noopener noreferrer"
          variant="secondary"
          size="lg"
          arrow
          className="w-full flex-none whitespace-nowrap lg:w-auto"
        >
          Visit demo site
        </Button>
      </Reveal>
    </section>
  );
}
