import { Badge } from "@/components/Badge";
import { Reveal } from "../../Reveal";
import { CaseCells } from "../CaseCells";

const steps = [
  {
    label: "Step 1",
    title: "Move to WordPress",
    description:
      "The site is plain HTML and CSS, made to be ported into a theme once the client approves it.",
  },
  {
    label: "Step 2",
    title: "Send the form for real",
    description:
      "Today the form checks the fields and shows its states but sends nothing. Next it should reach the company by email, with spam protection.",
  },
  {
    label: "Step 3",
    title: "Analytics after consent",
    description:
      "The cookie banner is ready. Analytics should load only after the visitor agrees.",
  },
];

export function OkvadaNextSteps() {
  return (
    <article id="next-steps" className="flex scroll-mt-section flex-col gap-6">
      <Reveal className="flex flex-col gap-4">
        <Badge>07 · Next steps</Badge>
        <h2 className="font-display text-heading text-ink md:text-display">
          What comes next
        </h2>
      </Reveal>
      <CaseCells cells={steps} />
    </article>
  );
}
