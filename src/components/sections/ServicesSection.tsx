import { Badge } from "@/components/Badge";
import { ServiceCell } from "@/components/ServiceCell";
import { Reveal } from "./Reveal";

const services = [
  {
    label: "RESEARCH",
    title: "Research and UX audit",
    description: "I study the market and find what stops users on your site.",
  },
  {
    label: "UX",
    title: "Wireframes and prototypes",
    description: "User flows and clickable prototypes, tested before visual design.",
  },
  {
    label: "DESIGN",
    title: "UI/UX design",
    description: "Interfaces built around a clear user path, on every screen size.",
  },
  {
    label: "SYSTEMS",
    title: "Design systems in Figma",
    description: "Components and tokens that keep every page consistent.",
  },
  {
    label: "CODE",
    title: "Front-end development",
    description: "Responsive layouts in HTML, CSS and JavaScript.",
  },
  {
    label: "TURNKEY",
    title: "Websites and landing pages",
    description: "From brief to launch, design and code by one person.",
  },
];

// Thin lines between cells: one column, two from `md`, three from `xl`.
function dividers(index: number) {
  return [
    "border-line",
    index > 0 ? "border-t" : "",
    index < 2 ? "md:border-t-0" : "",
    index % 2 ? "md:border-l" : "",
    index < 3 ? "xl:border-t-0" : "xl:border-t",
    index % 3 ? "xl:border-l" : "xl:border-l-0",
  ].join(" ");
}

export function ServicesSection() {
  return (
    <section id="services" className="scroll-mt-section pb-section">
      <div className="surface-night flex flex-col gap-6 rounded-card p-4 md:p-8">
        <Reveal className="flex flex-col gap-6">
          <Badge>What I do</Badge>
          <h2 className="font-display text-heading text-ink md:text-display">
            Design and code from one person
          </h2>
        </Reveal>
        <Reveal>
          <ul className="grid overflow-hidden rounded-card border border-line md:grid-cols-2 xl:grid-cols-3">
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
