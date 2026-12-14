import { Badge } from "@/components/Badge";
import type { CaseStudy } from "@/data/cases/types";
import { Reveal } from "../Reveal";

export function CaseOverview({
  number,
  title,
  text,
}: CaseStudy["overview"] & { number: string }) {
  return (
    <article id="overview" className="scroll-mt-section">
      <Reveal className="flex flex-col gap-4">
        <Badge>{`${number} · Overview`}</Badge>
        <h2 className="font-display text-section text-ink md:text-display">
          {title}
        </h2>
        <p className="max-w-prose font-text text-body text-ink md:text-lead">
          {text}
        </p>
      </Reveal>
    </article>
  );
}
