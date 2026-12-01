import okvada from "@/assets/okvada-cover.jpg";
import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { WorkCard } from "@/components/WorkCard";
import { Reveal } from "../Reveal";

// TODO: point the card to the OKVADA case page once it exists.
export function CaseNext() {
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
          title="OKVADA"
          description="Corporate website for a transport company"
          cover={okvada}
          href="/#work"
          tags={[
            "Corporate website",
            "Careers page",
            "SEO",
            "Work in progress",
          ]}
        />
      </Reveal>
    </section>
  );
}
