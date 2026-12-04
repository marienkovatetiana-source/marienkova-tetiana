import { Badge } from "@/components/Badge";
import { StepCard } from "@/components/StepCard";
import { processSteps } from "@/data/cases/viseori/process";
import { Reveal } from "../../Reveal";

export function ViseoriProcess() {
  return (
    <article id="process" className="flex scroll-mt-section flex-col gap-6">
      <Reveal className="flex flex-col gap-4">
        <Badge>03 · Process</Badge>
        <h2 className="font-display text-section text-ink md:text-display">
          From structure to live code
        </h2>
      </Reveal>
      {/* From `lg` cards 2 and 4 sit lower; the bottom padding holds the shift. */}
      <ol className="grid items-start gap-6 md:grid-cols-2 lg:pb-section">
        {processSteps.map((step, index) => (
          <li
            key={step.title}
            className={index % 2 ? "lg:relative lg:top-section" : ""}
          >
            <Reveal className="h-full">
              <StepCard number={index + 1} {...step} />
            </Reveal>
          </li>
        ))}
      </ol>
    </article>
  );
}
