import { Badge } from "@/components/Badge";
import { StepCard } from "@/components/StepCard";
import { Reveal } from "./Reveal";

const steps = [
  {
    title: "Competitor research",
    text: "I start with competitor analysis to understand the market.",
  },
  {
    title: "User flow",
    text: "I map the user flow down to the details, so everything is at hand and nobody searches the site for the right button.",
  },
  {
    title: "Wireframes",
    text: "Wireframes let you test the interface midway, without getting distracted by pretty pictures.",
  },
  {
    title: "Design in code",
    text: "Coding the design myself means the Figma file fully matches the live site.",
  },
];

const tools = [
  "Figma",
  "HTML",
  "CSS",
  "JavaScript",
  "Git & GitHub",
  "Webflow",
  "Framer",
  "Claude Code",
];

export function ProcessSection() {
  return (
    <section id="process" className="flex scroll-mt-section flex-col gap-6 pb-section">
      <Reveal className="flex flex-col gap-6">
        <Badge>How I work</Badge>
        <h2 className="font-display text-heading text-ink md:text-display">
          From research to a live site
        </h2>
        <p className="font-text text-body text-ink-muted">
          I build your website myself.
        </p>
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
      <ul className="flex flex-wrap gap-x-4 gap-y-2">
        {tools.map((tool) => (
          <li
            key={tool}
            className="whitespace-nowrap font-display text-label text-ink-muted"
          >
            {tool}
          </li>
        ))}
      </ul>
    </section>
  );
}
