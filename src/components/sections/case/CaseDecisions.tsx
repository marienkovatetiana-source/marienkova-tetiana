import { Badge } from "@/components/Badge";
import type { CaseStudy } from "@/data/cases/types";
import { Reveal } from "../Reveal";
import { CaseCells } from "./CaseCells";
import { CaseOptions } from "./CaseOptions";

export function CaseDecisions({
  number,
  cells,
  options,
  checks,
}: CaseStudy["decisions"] & { number: string }) {
  return (
    <article id="decisions" className="flex scroll-mt-section flex-col gap-6">
      <Reveal className="flex flex-col gap-4">
        <Badge>{`${number} · Decisions`}</Badge>
        <h2 className="font-display text-section text-ink md:text-display">
          What I chose, and why
        </h2>
      </Reveal>
      <CaseCells cells={cells} />
      {options ? <CaseOptions {...options} /> : null}
      {checks ? (
        <>
          <Reveal className="flex flex-col gap-4">
            <h3 className="font-display text-heading text-ink">
              {checks.title}
            </h3>
          </Reveal>
          <CaseCells cells={checks.cells} columns={checks.columns} />
        </>
      ) : null}
    </article>
  );
}
