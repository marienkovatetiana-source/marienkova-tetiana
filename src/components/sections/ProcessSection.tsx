import { Badge } from "@/components/Badge";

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
      <Badge as="h2">How I work</Badge>
      <p className="font-text text-body text-ink md:w-2/3 lg:w-1/2">
        From research to a live site, I build your website myself. I start with
        competitor analysis to understand the market. Then I map the user flow
        down to the details, so everything is at hand and nobody searches the
        site for the right button. Wireframes let you test the interface midway,
        without getting distracted by pretty pictures. Coding the design myself
        means the Figma file fully matches the live site.
      </p>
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
