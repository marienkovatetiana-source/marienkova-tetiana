import { Badge } from "@/components/Badge";
import { StackCard } from "@/components/StackCard";
import { Reveal } from "./Reveal";

const decisions = [
  {
    number: "01",
    title: "Research before screens",
    text: "Most companies list vacancies as a plain list of requirements. For OKVADA I designed a separate page that answers every question drivers have. It is easy to track in SEO and to promote with ads.",
  },
  {
    number: "02",
    title: "Answer the main doubt",
    text: "Clients of Plantin Beauty Studio often didn't know which service to choose. A block of answers and a WhatsApp button close that doubt.",
  },
];

export function ApproachSection() {
  return (
    <section
      id="approach"
      className="flex scroll-mt-section flex-col gap-6 pb-section"
    >
      <Reveal className="flex flex-col gap-6">
        <Badge>Approach</Badge>
        <h2 className="font-display text-section text-ink md:text-display">
          Decisions that shape every site
        </h2>
      </Reveal>
      <div className="grid gap-6 md:grid-cols-2">
        {decisions.map((decision, index) => (
          <Reveal key={decision.number} className="flex flex-col">
            {/* The second card is the dark accent. */}
            <StackCard {...decision} tone={index === 1 ? "ink" : "surface"} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
