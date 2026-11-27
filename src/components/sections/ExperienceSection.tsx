import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { DisclosureRow } from "@/components/DisclosureRow";
import { QuoteCard } from "@/components/QuoteCard";
import { resumeHref } from "./links";
import { Reveal } from "./Reveal";

const experience = [
  {
    title: "Web and UI/UX design",
    meta: "1 year",
    text: "Multi-page websites from scratch for companies that had no site: research, design systems in Figma, responsive front-end.",
  },
  {
    title: "Content and SMM",
    meta: "~4 years",
    text: "Content and social media for a beauty salon.",
  },
];

export function ExperienceSection() {
  return (
    <section id="experience" className="flex scroll-mt-section flex-col gap-6 pb-section">
      <Badge as="h2">Experience</Badge>
      <div className="flex flex-col gap-8 lg:flex-row">
        <div className="lg:w-1/2">
          {/* Sticks while the list next to it is on screen. */}
          <div className="lg:sticky lg:top-section">
            <Reveal>
              <QuoteCard quote="I design and code websites for businesses starting from zero.">
                <Button href={resumeHref} variant="secondary">
                  Resume
                </Button>
              </QuoteCard>
            </Reveal>
          </div>
        </div>
        <div className="lg:w-1/2">
          {experience.map(({ text, ...row }) => (
            <DisclosureRow key={row.title} {...row}>
              {text}
            </DisclosureRow>
          ))}
        </div>
      </div>
    </section>
  );
}
