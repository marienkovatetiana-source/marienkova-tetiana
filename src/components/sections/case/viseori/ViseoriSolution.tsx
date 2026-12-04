import { Badge } from "@/components/Badge";
import { scenes } from "@/data/cases/viseori/scenes";
import { Reveal } from "../../Reveal";
import { DeviceScene } from "../DeviceScene";

export function ViseoriSolution() {
  return (
    <article id="solution" className="flex scroll-mt-section flex-col gap-6">
      <Reveal className="flex flex-col gap-4">
        <Badge>05 · Solution</Badge>
        <h2 className="font-display text-section text-ink md:text-display">
          Choose a service, then check the work
        </h2>
        <p className="max-w-prose font-text text-body text-ink md:text-lead">
          The main path on desktop and mobile, step by step.
        </p>
      </Reveal>
      {scenes.map((item) => (
        <Reveal key={item.title} className="rounded-card bg-surface p-8">
          <DeviceScene {...item} />
        </Reveal>
      ))}
    </article>
  );
}
