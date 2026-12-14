import { Badge } from "@/components/Badge";
import { StackCard } from "@/components/StackCard";
import type { CaseStudy } from "@/data/cases/types";
import { Reveal } from "../Reveal";

// Each next card sits a little lower in the stack. Top and bottom padding add
// up to the same height, so the steps stay when the stack scrolls away.
const offsets = [
  "md:pb-8",
  "md:pt-2 md:pb-6",
  "md:pt-4 md:pb-4",
  "md:pt-6 md:pb-2",
  "md:pt-8",
];

export function CaseChallenge({
  number,
  problems,
}: CaseStudy["challenge"] & { number: string }) {
  return (
    <article id="challenge" className="flex scroll-mt-section flex-col gap-6">
      <Reveal className="flex flex-col gap-4">
        <Badge>{`${number} · Challenge`}</Badge>
        <h2 className="font-display text-section text-ink md:text-display">
          What the site had to get right
        </h2>
      </Reveal>
      <ol className="flex flex-col gap-6 md:gap-0">
        {problems.map((problem, index) => (
          <li
            key={problem.number}
            className={`flex flex-col md:sticky md:top-section ${offsets[index]}`}
          >
            {/* The soft shadow lifts the pile off the flat project card. */}
            <div className="flex flex-1 flex-col rounded-card shadow-soft">
              <StackCard
                {...problem}
                tone={index === problems.length - 1 ? "accent" : "surface"}
              />
            </div>
          </li>
        ))}
      </ol>
    </article>
  );
}
