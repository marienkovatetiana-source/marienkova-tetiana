import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { heroImages, heroMotion } from "@/data/cases/okvada/scenes";
import { DeviceScene } from "../DeviceScene";

export const okvadaLiveHref =
  "https://marienkovatetiana-source.github.io/okvada/";

export function OkvadaHero() {
  return (
    <section
      id="case-hero"
      className="flex scroll-mt-section flex-col gap-8 py-8 md:py-section"
    >
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex flex-col items-start gap-6 lg:w-2/3">
          <Badge>Case study</Badge>
          <h1 className="font-display text-heading text-ink md:text-display">
            OKVADA
          </h1>
          <p className="font-text text-body text-ink-muted md:text-lead">
            A website for a road freight company that wins the trust of
            business clients and recruits drivers.
          </p>
        </div>
        <div className="flex w-full flex-none flex-col gap-3 md:w-auto md:flex-row md:items-center">
          <Button
            href={okvadaLiveHref}
            target="_blank"
            rel="noopener noreferrer"
            size="lg"
            arrow
            className="w-full whitespace-nowrap md:w-auto"
          >
            Visit live site
          </Button>
          <Button
            href="/#work"
            variant="ghost"
            size="lg"
            className="w-full whitespace-nowrap md:w-auto"
          >
            All work
          </Button>
        </div>
      </div>
      <DeviceScene
        desktop={heroImages.desktop}
        mobile={heroImages.mobile}
        motion={heroMotion}
        caption="Home page on desktop and mobile. Click the screens to pause or play."
      />
    </section>
  );
}
