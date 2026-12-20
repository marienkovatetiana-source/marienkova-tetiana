import { ServiceCell } from "@/components/ServiceCell";
import type { Results } from "@/data/cases/types";
import { Reveal } from "../Reveal";
import { CaseCells } from "./CaseCells";
import { CaseHeading } from "./CaseHeading";

export function CaseResults({
  number,
  title,
  cells,
}: Results & { number: string }) {
  return (
    <article id="results" className="flex scroll-mt-section flex-col gap-6">
      <CaseHeading label={`${number} · Results`} title={title} />
      {/* One card takes the whole row. */}
      {cells.length === 1 ? (
        <Reveal className="overflow-hidden rounded-card border border-line">
          <ServiceCell {...cells[0]} />
        </Reveal>
      ) : (
        <CaseCells cells={cells} columns={2} />
      )}
    </article>
  );
}
