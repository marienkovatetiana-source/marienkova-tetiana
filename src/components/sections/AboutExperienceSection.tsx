import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { ServiceCell } from "@/components/ServiceCell";
import { StackCard } from "@/components/StackCard";
import { resumeFileHref } from "./links";
import { Reveal } from "./Reveal";

const contactHref = "/contact";

// A short version of the resume: enough to make a recruiter open the full one.
const skills = [
  {
    label: "UX",
    title: "From research to prototype",
    description: "I find out what people need before I draw screens.",
    tags: ["User Interviews", "Usability Testing", "User Flows", "Prototyping"],
  },
  {
    label: "UI",
    title: "Design systems",
    description: "Consistent interfaces for every screen size.",
    tags: ["Figma", "UI Kits", "Design Tokens", "WCAG AA"],
  },
  {
    label: "Front-end",
    title: "Design I can build",
    description: "I code my designs and work closely with developers.",
    tags: ["HTML", "CSS", "JavaScript", "AI-assisted Design"],
  },
];

// Work first, newest first; then education and languages.
const background = [
  {
    label: "February 2026 – now",
    title: "UX/UI Designer, VISEORI",
    description:
      "Main designer at a digital agency: websites for clients, ad creatives and handoff to developers.",
  },
  {
    label: "April 2022 – January 2026",
    title: "Graphic Designer & Salon Administrator, PNS Belgium",
    description:
      "Brand visuals, ad creatives, Google banners, print and social media content for the company’s businesses; client service and bookings at its beauty salon.",
    link: { href: "/graphic", label: "See my graphic design work" },
  },
  {
    label: "Education · GoIT",
    title: "UX/UI Engineering with AI",
    description:
      "2026–2027. Also Full Stack Development (2026–2027) and UI/UX Design (2026).",
  },
  {
    label: "Languages",
    title: "English: Upper-Intermediate (B2)",
    description: "Ukrainian and Russian are native.",
  },
];

// Thin lines between cells: one column, then three from `lg`.
function skillDividers(index: number) {
  return [
    "border-line",
    index > 0 ? "border-t lg:border-l lg:border-t-0" : "",
  ].join(" ");
}

// Thin lines between cells: one column, then two from `md`.
function backgroundDividers(index: number) {
  return [
    "border-line",
    index > 0 ? "border-t" : "",
    index === 1 ? "md:border-t-0" : "",
    index % 2 ? "md:border-l" : "",
  ].join(" ");
}

/** Experience at a glance, the resume to download and the call to get in touch. */
export function AboutExperienceSection() {
  return (
    <section
      id="experience"
      className="flex scroll-mt-section flex-col gap-6 pb-section"
    >
      {/* The download stays at the top: the header "Resume" button leads here. */}
      <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col items-start gap-6">
          <Badge>Experience</Badge>
          <h2 className="font-display text-section text-ink md:text-display">
            My resume in short
          </h2>
        </div>
        <Button
          href={resumeFileHref}
          download
          size="lg"
          arrow
          className="w-full flex-none whitespace-nowrap md:w-auto"
        >
          Download resume (PDF)
        </Button>
      </Reveal>
      {/* The dark block breaks up the light page, like the services on Home. */}
      <div className="surface-night rounded-card p-4 md:p-8">
        <Reveal>
          <ul className="grid overflow-hidden rounded-card border border-line lg:grid-cols-3">
            {skills.map((skill, index) => (
              <li key={skill.title} className={skillDividers(index)}>
                <ServiceCell {...skill} />
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
      <Reveal>
        <ul className="grid overflow-hidden rounded-card border border-line md:grid-cols-2">
          {background.map(({ link, ...entry }, index) => (
            <li
              key={entry.title}
              className={`flex flex-col bg-canvas ${backgroundDividers(index)}`}
            >
              <div className="flex-1">
                <ServiceCell {...entry} />
              </div>
              {link ? (
                <div className="px-6 pb-6">
                  <Button href={link.href} variant="secondary" arrow>
                    {link.label}
                  </Button>
                </div>
              ) : null}
            </li>
          ))}
        </ul>
      </Reveal>
      <div id="next" className="flex scroll-mt-section flex-col">
        <Reveal className="flex flex-col">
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
