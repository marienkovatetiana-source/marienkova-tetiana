import { Badge } from "@/components/Badge";
import { Reveal } from "../../Reveal";
import { CaseCells } from "../CaseCells";

const decisions = [
  {
    label: "Decision 1",
    title: "A driver page, not a vacancy list",
    description:
      "A vacancy list becomes one block of text once every benefit is written out, and drivers rarely have a CV. A page of cards answers their questions one by one, pay first. They apply by messaging a Telegram bot, and a button to the manager is always close.",
  },
  {
    label: "Decision 2",
    title: "Trust first, not selling",
    description:
      "OKVADA needed trust more than new requests. So no price calculator, and Fleet became part of Services instead of a page of its own. The fleet, insurance and certificates sit near the top.",
  },
  {
    label: "Decision 3",
    title: "A map of lanes in motion",
    description:
      "The map shows the weekly lanes and a sample route with a moving truck, to show how a load travels. The real GPS link comes from the manager on request.",
  },
];

const checks = [
  {
    label: "Interviews",
    title: "Before any design",
    description:
      "I interviewed people on both sides of the site before drawing anything.",
  },
  {
    label: "Usability test",
    title: "Three tasks, remotely",
    description:
      "On their own phones, people looked for what they need to start work, how a visa works and how to apply.",
  },
  {
    label: "Found",
    title: "Too much text",
    description: "The visa and relocation text was too long to read.",
  },
  {
    label: "Changed",
    title: "Visa became its own section",
    description:
      "Shorter wording, and short steps that catch the eye.",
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
