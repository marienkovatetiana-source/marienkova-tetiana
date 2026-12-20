import Image from "next/image";
import { Badge } from "@/components/Badge";
import type { Solution } from "@/data/cases/types";
import { Reveal } from "../Reveal";
import { CaseCells } from "./CaseCells";
import { DeviceScene } from "./DeviceScene";

export function CaseSolution({
  number,
  title,
  lead,
  scenes,
  results,
  comparison,
}: Solution & { number: string }) {
  return (
    <article id="solution" className="flex scroll-mt-section flex-col gap-6">
      <Reveal className="flex flex-col gap-4">
        <Badge>{`${number} · Solution`}</Badge>
        <h2 className="font-display text-section text-ink md:text-display">
          {title}
        </h2>
        {lead ? (
          <p className="max-w-prose font-text text-body text-ink md:text-lead">
            {lead}
          </p>
        ) : null}
      </Reveal>
      {scenes.map((scene) => (
        <Reveal key={scene.title} className="rounded-card bg-surface p-8">
          <DeviceScene {...scene} />
        </Reveal>
      ))}
      {comparison ? (
        <Reveal className="flex flex-col gap-4 rounded-card bg-surface p-8">
          <h3 className="font-display text-heading text-ink">
            {comparison.title}
          </h3>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {comparison.figures.map(({ caption, image }) => (
              <figure key={caption} className="flex flex-col gap-2">
                <Image
                  src={image.src}
                  width={image.width}
                  height={image.height}
                  alt={image.alt}
                  className="h-auto w-full rounded-card border border-line"
                />
                <figcaption className="font-text text-caption text-ink-muted">
                  {caption}
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="font-text text-caption text-ink-muted">
            {comparison.note}
          </p>
        </Reveal>
      ) : null}
      {results ? <CaseCells cells={results} columns={2} /> : null}
    </article>
  );
}
