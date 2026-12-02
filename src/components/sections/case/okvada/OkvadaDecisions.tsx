import { Badge } from "@/components/Badge";
import { Reveal } from "../../Reveal";
import { CaseCells } from "../CaseCells";

const decisions = [
  {
    label: "Decision 1",
    title: "A driver page, not a vacancy list",
    description:
      "A list of requirements, like on HeadHunter, becomes one block of text once every benefit is written out. A page of cards answers a driver's questions one by one: pay, schedule, trucks, visa help, requirements, how to apply. A button to reach the manager is always close. The page is also easy to track in SEO and to promote with ads.",
  },
  {
    label: "Decision 2",
    title: "Trust first, not a price calculator",
    description:
      "OKVADA works mainly with regular clients, so the site presents the company instead of selling prices. I removed the quote bar, the price form and the “Get a price” buttons. The fleet, the insurance and the certificates sit near the top, and there is one contact form.",
  },
  {
    label: "Decision 3",
    title: "One set of tokens, little motion",
    description:
      "Every colour, size, radius and duration is a named token, and the names match Figma. Motion is a short list of effects with no parallax and no counters, and it switches off for reduced motion. The layout is made for the phone first.",
  },
];

const checks = [
  {
    label: "Interviews",
    title: "Before any design",
    description:
      "Before drawing anything, I interviewed people on both sides of the site: the company and the drivers it wants to hire.",
  },
  {
    label: "Usability test",
    title: "Three tasks, remotely",
    description:
      "People did the tasks on their own phones and told me how it went: find what you need to start work, understand how a visa and relocation work, and find how to apply.",
  },
  {
    label: "Found",
    title: "Too much text",
    description:
      "The visa and relocation text was long, and it got in the way of finding the answer.",
  },
  {
    label: "Changed",
    title: "Visa became its own section",
    description:
      "I simplified the wording and gave visa and relocation a section of its own, with short steps that catch the eye.",
  },
];

export function OkvadaDecisions() {
  return (
    <article id="decisions" className="flex scroll-mt-section flex-col gap-6">
      <Reveal className="flex flex-col gap-4">
        <Badge>04 · Decisions</Badge>
        <h2 className="font-display text-heading text-ink md:text-display">
          What I chose, and why
        </h2>
      </Reveal>
      <CaseCells cells={decisions} />
      <Reveal className="flex flex-col gap-4">
        <h3 className="font-display text-heading text-ink">
          Interviews and testing
        </h3>
      </Reveal>
      <CaseCells cells={checks} columns={2} />
    </article>
  );
}
