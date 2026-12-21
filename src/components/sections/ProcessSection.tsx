import { Badge } from "@/components/Badge";
import { StepCard } from "@/components/StepCard";
import { Reveal } from "./Reveal";

const steps = [
  {
    title: "Brief",
    text: "We talk through your goals, audience and what the site has to do.",
  },
  {
    title: "Competitor research",
    text: "I study competitors to understand the market.",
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
    title: "UI design",
    text: "I design the screens in Figma, with components, states and mobile.",
  },
  {
    title: "Code",
    text: "I turn the Figma file into a responsive site in HTML, CSS and JavaScript.",
  },
  {
    title: "Launch",
    text: "I check forms, speed and SEO, put the site online and hand it over.",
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
          From brief to a live site
        </h2>
      </Reveal>
      {/* From `lg` four in a row with every second card a little lower, and the
          second row moved half a card to the right: nine columns, two per card.
          The bottom padding holds the shift. */}
      <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-9 lg:gap-y-8 lg:pb-6">
        {steps.map((step, index) => (
          <li
            key={step.title}
            className={`lg:col-span-2 ${index === 4 ? "lg:col-start-2" : ""} ${
              index % 2 ? "lg:relative lg:top-6" : ""
            }`}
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
