import viseori from "@/assets/viseori-cover.jpg";
import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { WorkCard } from "@/components/WorkCard";
import { Reveal } from "../../Reveal";
import { okvadaLiveHref } from "./OkvadaHero";

export function OkvadaNight() {
  return (
    <section id="case-night" className="pb-section">
      <Reveal className="surface-night flex flex-col gap-8 rounded-card p-8 lg:flex-row lg:items-end lg:justify-between">
        <p className="max-w-3xl font-display text-section text-ink md:text-display">
          I designed and coded one site for clients and for drivers, in two
          languages.
        </p>
        <Button
          href={okvadaLiveHref}
          target="_blank"
          rel="noopener noreferrer"
          variant="secondary"
          size="lg"
          arrow
          className="w-full flex-none whitespace-nowrap lg:w-auto"
        >
          Visit online demo
        </Button>
      </Reveal>
    </section>
  );
}

// TODO: point the card to the VISEORI case page once it exists.
export function OkvadaNext() {
  return (
    <section
      id="case-next"
      aria-labelledby="case-next-title"
      className="flex flex-col gap-8 pb-section"
    >
      <Reveal className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div id="case-next-title">
          <Badge as="h2">Next project</Badge>
        </div>
        <Button href="/#work" variant="secondary" className="w-full md:w-auto">
          All work
        </Button>
      </Reveal>
      <Reveal>
        <WorkCard
          layout="sheet-wide"
          tone="accent"
          title="VISEORI"
          description="Project for a digital agency"
          cover={viseori}
          href="/#work"
          tags={["Digital agency", "Lead generation"]}
        />
      </Reveal>
    </section>
  );
}
