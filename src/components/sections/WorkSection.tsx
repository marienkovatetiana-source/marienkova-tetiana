import type { StaticImageData } from "next/image";
import okvada from "@/assets/okvada-cover.jpg";
import plantin from "@/assets/plantin-cover.jpg";
import viseori from "@/assets/viseori-cover.jpg";
import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { WorkCard } from "@/components/WorkCard";
import { Reveal } from "./Reveal";

// TODO: point the cards and "All work" to the case pages once they exist.
const works: {
  title: string;
  description: string;
  cover: StaticImageData;
  tags: string[];
  tone: "surface" | "accent" | "ink";
}[] = [
  {
    title: "OKVADA",
    description: "Corporate website for a transport company",
    cover: okvada,
    tags: ["Corporate website", "Careers page", "SEO"],
    tone: "surface",
  },
  {
    title: "VISEORI",
    description: "Project for a digital agency",
    cover: viseori,
    tags: ["Digital agency", "Lead generation"],
    tone: "accent",
  },
  {
    title: "Plantin Beauty Studio",
    description: "Multi-page website for a nail studio",
    cover: plantin,
    tags: ["Online booking", "FAQ"],
    tone: "ink",
  },
];

export function WorkSection() {
  return (
    <section id="work" className="flex scroll-mt-section flex-col gap-6 pb-section">
      <Reveal className="flex flex-col gap-6">
        <Badge as="h2">Selected work</Badge>
      </Reveal>
      <div className="grid gap-6 lg:grid-cols-2">
        {works.map((work, index) => (
          <Reveal
            key={work.title}
            // Side by side cards appear one after another; the third spans both columns.
            className={`${index === 1 ? "lg:delay-150" : ""} ${index === 2 ? "lg:col-span-2" : ""}`}
          >
            <WorkCard {...work} href="#work" layout="sheet" />
          </Reveal>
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
