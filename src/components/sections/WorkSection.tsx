import okvada from "@/assets/okvada-cover.jpg";
import plantin from "@/assets/plantin-cover.jpg";
import viseori from "@/assets/viseori-cover.jpg";
import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { WorkCard } from "@/components/WorkCard";

// TODO: point the cards and "All work" to the case pages once they exist.
const works = [
  {
    title: "OKVADA",
    description: "Corporate website for a transport company",
    cover: okvada,
  },
  {
    title: "VISEORI",
    description: "Project for a digital agency",
    cover: viseori,
  },
  {
    title: "Plantin Beauty Studio",
    description: "Multi-page website for a nail studio",
    cover: plantin,
  },
];

export function WorkSection() {
  return (
    <section id="work" className="flex scroll-mt-section flex-col gap-6 pb-section">
      <Badge as="h2">Selected work</Badge>
      <div className="flex flex-col gap-6">
        {works.map((work) => (
          <WorkCard key={work.title} {...work} href="#work" layout="wide" />
        ))}
      </div>
      <div className="flex flex-col md:items-start">
        <Button href="#work" variant="secondary" className="w-full md:w-auto">
          All work
        </Button>
      </div>
    </section>
  );
}
