import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import type { CaseStudy } from "@/data/cases/types";
import { DeviceScene } from "./DeviceScene";

export function CaseHero({
  title,
  lead,
  scene,
  demo,
}: CaseStudy["hero"] & Pick<CaseStudy, "demo">) {
  return (
    <section
      id="case-hero"
      className="flex scroll-mt-section flex-col gap-8 py-8 md:py-section"
    >
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex flex-col items-start gap-6 lg:w-2/3">
          <Badge>Case study</Badge>
          <h1 className="font-display text-hero text-ink md:text-display">
            {title}
          </h1>
          <p className="font-text text-body text-ink-muted md:text-lead">
            {lead}
          </p>
        </div>
        <div className="flex w-full flex-none flex-col gap-3 md:w-auto md:flex-row md:items-center">
          <Button
            href={demo.href}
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
      <DeviceScene {...scene} />
    </section>
  );
}
