import { Badge } from "@/components/Badge";
import { StepCard } from "@/components/StepCard";
import { Reveal } from "./Reveal";

const steps = [
  {
    title: "Competitor research",
    text: "After the brief, I study competitors to understand the market.",
  },
  {
    title: "User flow",
    text: "I map the key path, so the right button is always at hand.",
  },
  {
    title: "Wireframes",
    text: "The structure comes first, without visual distractions.",
  },
  {
    title: "Test",
    text: "I walk through the key tasks and fix what gets in the way before UI.",
  },
  {
    title: "Design in code",
    text: "I code the design to match the Figma file, then launch it.",
  },
];

export function ProcessSection() {
  return (
    <section
      id="process"
      className="flex scroll-mt-section flex-col gap-6 pb-section"
    >
      <Reveal className="flex flex-col gap-6">
        <Badge>How I work</Badge>
        <h2 className="font-display text-section text-ink md:text-display">
          From research to a live site
        </h2>
      </Reveal>
      {/* From `lg` cards 2 and 4 sit lower; the bottom padding holds the shift. */}
      <ol className="grid gap-6 lg:grid-cols-2 lg:pb-section">
        {steps.map((step, index) => (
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
    </section>
  );
}
