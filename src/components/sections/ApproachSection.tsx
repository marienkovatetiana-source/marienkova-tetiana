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
  {
    number: "03",
    title: "One person from design to code",
    text: "I move the design into code myself, so nothing gets lost between the designer and the developer.",
  },
];

export function ApproachSection() {
  return (
    <section id="approach" className="flex scroll-mt-section flex-col gap-6 pb-section">
      <Reveal className="flex flex-col gap-6">
        <Badge>Approach</Badge>
        <h2 className="font-display text-heading text-ink md:text-display">
          Decisions that shape every site
        </h2>
      </Reveal>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {decisions.map((decision, index) => (
          // From `md` to `lg` the third card spans both columns.
          <Reveal
            key={decision.number}
            className={`flex flex-col ${index === 2 ? "md:col-span-2 lg:col-span-1" : ""}`}
          >
            {/* The middle card is the dark accent. */}
            <StackCard {...decision} tone={index === 1 ? "ink" : "surface"} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
