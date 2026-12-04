import { Badge } from "@/components/Badge";
import { Reveal } from "../../Reveal";
import { CaseCells } from "../CaseCells";

const decisions = [
  {
    label: "Decision 1",
    title: "Bold, but easy on the eyes",
    description:
      "The client wanted a site that catches the eye at once. With everything highlighted, nothing stood out. I found the middle ground: softer colours, more space, lime only for actions and a soft blue for information.",
  },
  {
    label: "Decision 2",
    title: "A service wheel in the first screen",
    description:
      "The six directions sit next to the promise, and each segment leads straight to its part of Services. The centre stands for the overall growth plan.",
  },
  {
    label: "Decision 3",
    title: "Prices as short rows",
    description:
      "Each service is a list of offers with a starting price. The details open on demand, so the page stays easy to scan and compare.",
  },
];

export function ViseoriDecisions() {
  return (
    <article id="decisions" className="flex scroll-mt-section flex-col gap-6">
      <Reveal className="flex flex-col gap-4">
        <Badge>04 · Decisions</Badge>
        <h2 className="font-display text-section text-ink md:text-display">
          What I chose, and why
        </h2>
      </Reveal>
      <CaseCells cells={decisions} />
    </article>
  );
}
