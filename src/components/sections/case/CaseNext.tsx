import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { WorkCard } from "@/components/WorkCard";
import type { CaseStudy } from "@/data/cases/types";
import { Reveal } from "../Reveal";

export function CaseNext(project: CaseStudy["next"]) {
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
        <Button href="/work" variant="secondary" className="w-full md:w-auto">
          All work
        </Button>
      </Reveal>
      <Reveal>
        <WorkCard layout="sheet-wide" {...project} />
      </Reveal>
    </section>
  );
}
