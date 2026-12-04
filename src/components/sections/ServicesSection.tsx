import { Badge } from "@/components/Badge";
import { ServiceCell } from "@/components/ServiceCell";
import { Reveal } from "./Reveal";

const services = [
  {
    label: "RESEARCH",
    title: "Research and UX",
    description:
      "UX audit, user flows and clickable prototypes before visual design.",
    tags: ["Figma", "FigJam", "Interviews", "Wireframes", "Usability testing"],
  },
  {
    label: "DESIGN",
    title: "UI design and design systems",
    description:
      "Interfaces for every screen size, with components and tokens in Figma.",
    tags: [
      "Figma",
      "Auto Layout",
      "UI Kits",
      "Design Tokens",
      "Storybook",
      "Claude AI",
    ],
  },
  {
    label: "BUILD",
    title: "Websites and landing pages",
    description: "From brief to launch.",
    tags: ["HTML5", "CSS3", "JavaScript", "Vite", "GitHub", "Vercel"],
  },
];

// Thin lines between cells: one column, three from `lg`.
function dividers(index: number) {
  return [
    "border-line",
    index > 0 ? "border-t lg:border-l lg:border-t-0" : "",
  ].join(" ");
}

export function ServicesSection() {
  return (
    <section id="services" className="scroll-mt-section pb-section">
      <div className="surface-night flex flex-col gap-6 rounded-card p-4 md:p-8">
        <Reveal className="flex flex-col gap-6">
          <Badge>What I do</Badge>
          <h2 className="font-display text-section text-ink md:text-display">
            Design and code from one person
          </h2>
        </Reveal>
        <Reveal>
          <ul className="grid overflow-hidden rounded-card border border-line lg:grid-cols-3">
            {services.map((service, index) => (
              <li key={service.title} className={dividers(index)}>
                <ServiceCell {...service} />
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
