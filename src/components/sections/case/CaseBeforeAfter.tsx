import Image from "next/image";
import type { BeforeAfter } from "@/data/cases/types";
import { Reveal } from "../Reveal";
import { CaseHeading } from "./CaseHeading";

export function CaseBeforeAfter({
  number,
  title,
  figures,
  note,
}: BeforeAfter & { number: string }) {
  return (
    <article id="beforeafter" className="flex scroll-mt-section flex-col gap-6">
      <CaseHeading label={`${number} · Before and after`} title={title} />
      <Reveal className="flex flex-col gap-8 rounded-card bg-surface p-6">
        {figures.map(({ caption, image }) => (
          <figure key={caption} className="flex flex-col gap-2">
            {/* The name stands above its screenshot, apart from the text on the screen. */}
            <figcaption className="font-display text-heading text-ink">
              {caption}
            </figcaption>
            <Image
              src={image.src}
              width={image.width}
              height={image.height}
              alt={image.alt}
              className="h-auto w-full rounded-card border border-line shadow-soft"
            />
          </figure>
        ))}
        {note ? <p className="font-text text-body text-ink">{note}</p> : null}
      </Reveal>
    </article>
  );
}
