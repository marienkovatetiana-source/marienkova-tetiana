import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { heroImages, heroMotion } from "@/data/cases/viseori/scenes";
import { DeviceScene } from "../DeviceScene";

export const viseoriLiveHref = "https://viseori.vercel.app/en/";

export function ViseoriHero() {
  return (
    <section
      id="case-hero"
      className="flex scroll-mt-section flex-col gap-8 py-8 md:py-section"
    >
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex flex-col items-start gap-6 lg:w-2/3">
          <Badge>Case study</Badge>
          <h1 className="font-display text-hero text-ink md:text-display">
            VISEORI
          </h1>
          <p className="font-text text-body text-ink-muted md:text-lead">
            A website for a digital agency that brings six service areas, their
            prices and case studies into one clear structure.
          </p>
        </div>
        <div className="flex w-full flex-none flex-col gap-3 md:w-auto md:flex-row md:items-center">
          <Button
            href={viseoriLiveHref}
            target="_blank"
            rel="noopener noreferrer"
            size="lg"
            arrow
            className="w-full whitespace-nowrap md:w-auto"
          >
            Visit online demo
          </Button>
        </div>
      </div>
      <DeviceScene
        desktop={heroImages.desktop}
        mobile={heroImages.mobile}
        motion={heroMotion}
        caption="The segments and the centre of the wheel light up under the cursor, then the home page scrolls to the footer. Click the screens to pause or play."
      />
    </section>
  );
}
