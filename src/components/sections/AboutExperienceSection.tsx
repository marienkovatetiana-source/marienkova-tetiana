import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { StackCard } from "@/components/StackCard";
import { Reveal } from "./Reveal";

// TODO: point to /contacts once the page exists.
const contactHref = "/#contact";

/** Experience and, beside it from `md`, the call to get in touch. */
export function AboutExperienceSection() {
  return (
    <section
      id="experience"
      className="flex scroll-mt-section flex-col gap-8 pb-section md:flex-row md:items-stretch"
    >
      <Reveal className="flex flex-col gap-6 md:w-1/2">
        <Badge as="h2">Experience</Badge>
        <p className="font-text text-body text-ink">
          I&apos;m a UX/UI Designer at VISEORI, a digital agency, where I&apos;ve
          been designing interfaces since February 2026 and built the
          company&apos;s website. I&apos;ve also built websites for OKVADA, a
          transport company, and for Plantin Beauty Studio, a nail studio. Before
          VISEORI I spent almost four years at PNS in Belgium, looking after
          website and marketing content and making visuals for digital platforms.
          I studied UI/UX design at GoIT, where I&apos;m now taking the full stack
          course; my Ukrainian and Russian are native, and my English is
          intermediate.
        </p>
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
