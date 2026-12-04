import { Badge } from "@/components/Badge";
import type { CaseStudy } from "@/data/cases/types";
import { Reveal } from "../Reveal";

export function CaseOverview({ title, text }: CaseStudy["overview"]) {
  return (
    <article id="overview" className="scroll-mt-section">
      <Reveal className="flex flex-col gap-4">
        <Badge>01 · Overview</Badge>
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
