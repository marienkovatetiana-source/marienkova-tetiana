import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { WorkCard } from "@/components/WorkCard";
import { cardProps, getNextWork } from "@/lib/work";
import { Reveal } from "../Reveal";

/** The next case in the list (by the Order field in the admin). */
export async function CaseNext({ slug }: { slug: string }) {
  const next = await getNextWork(slug);
  if (!next) return null;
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
        <WorkCard layout="sheet-wide" {...cardProps(next)} />
      </Reveal>
    </section>
  );
}
