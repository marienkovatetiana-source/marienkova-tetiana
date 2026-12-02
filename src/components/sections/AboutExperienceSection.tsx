import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { ServiceCell } from "@/components/ServiceCell";
import { StackCard } from "@/components/StackCard";
import { Reveal } from "./Reveal";

const contactHref = "/contact";

// Newest first.
const experience = [
  {
    label: "February 2026 – now",
    title: "UX/UI Designer, VISEORI",
    description:
      "Digital agency. I design interfaces and built the company's website.",
  },
  {
    label: "2026 · Websites",
    title: "OKVADA and Plantin Beauty Studio",
    description:
      "Websites for a transport company and a nail studio.",
  },
  {
    label: "Before VISEORI · almost 4 years",
    title: "PNS, Belgium",
    description:
      "Website and marketing content, and visuals for digital platforms.",
  },
  {
    label: "Education",
    title: "GoIT",
    description: "UI/UX design. Now taking the full stack course.",
  },
  {
    label: "Languages",
    title: "English: Upper-Intermediate (B2)",
    description: "Ukrainian and Russian are native.",
  },
];

/** Experience and, beside it from `md`, the call to get in touch. */
export function AboutExperienceSection() {
  return (
    <section
      id="experience"
      className="flex scroll-mt-section flex-col gap-8 pb-section md:flex-row md:items-start"
    >
      <Reveal className="flex flex-col gap-6 md:w-1/2">
        <Badge as="h2">Experience</Badge>
        <ol className="flex flex-col divide-y divide-line overflow-hidden rounded-card border border-line">
          {experience.map((entry) => (
            <li key={entry.title}>
              <ServiceCell {...entry} />
            </li>
          ))}
        </ol>
      </Reveal>
      <div id="next" className="flex scroll-mt-section flex-col md:w-1/2">
        <Reveal className="flex flex-1 flex-col">
          <StackCard
            tone="accent"
            title="I'd love to hear about the role or project you have in mind."
          >
            <div className="flex w-full flex-col md:w-auto">
              <Button
                href={contactHref}
                variant="secondary"
                arrow
                className="w-full md:w-auto"
              >
                Get in touch
              </Button>
            </div>
          </StackCard>
        </Reveal>
      </div>
    </section>
  );
}
