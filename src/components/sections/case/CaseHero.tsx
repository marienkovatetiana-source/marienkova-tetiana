import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { heroMotion } from "@/data/cases/plantin/scenes";
import { DeviceScene } from "./DeviceScene";

export const liveSiteHref =
  "https://marienkovatetiana-source.github.io/plantin-beauty/";

export function CaseHero() {
  return (
    <section
      id="case-hero"
      className="flex scroll-mt-section flex-col gap-8 py-8 md:py-section"
    >
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex flex-col items-start gap-6 lg:w-2/3">
          <Badge>Case study</Badge>
          <h1 className="font-display text-heading text-ink md:text-display">
            Plantin Beauty Studio
          </h1>
          <p className="font-text text-body text-ink-muted md:text-lead">
            A multi-page website for a beauty studio in Antwerp, built for online
            booking.
          </p>
        </div>
        <div className="flex w-full flex-none flex-col gap-3 md:w-auto md:flex-row md:items-center">
          <Button
            href={liveSiteHref}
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
        desktop={[
          {
            src: "/cases/plantin/hero-home-desktop.webp",
            width: 2200,
            height: 12856,
            alt: "Home page of the Plantin Beauty Studio website on a laptop, scrolling from the first screen to the footer",
          },
        ]}
        mobile={[
          {
            src: "/cases/plantin/hero-home-mobile.webp",
            width: 700,
            height: 16333,
            alt: "The same home page on a phone, scrolling in step with the laptop",
          },
        ]}
        motion={heroMotion}
        caption="Home page on desktop and mobile. Click the screens to pause or play."
      />
    </section>
  );
}
