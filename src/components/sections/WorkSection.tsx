import type { StaticImageData } from "next/image";
import okvada from "@/assets/okvada-cover.jpg";
import plantin from "@/assets/plantin-cover.jpg";
import viseori from "@/assets/viseori-cover.jpg";
import { Button } from "@/components/Button";
import { WorkStack } from "./WorkStack";

// TODO: /work/viseori only redirects to the list until its case is written.
// TODO: point "All work" to the page of all projects once it exists.
const works: {
  href?: string;
  title: string;
  description: string;
  cover: StaticImageData;
  tags: string[];
  tone: "surface" | "accent" | "ink";
}[] = [
  {
    href: "/work/okvada",
    title: "OKVADA",
    description: "Corporate website for a transport company",
    cover: okvada,
    tags: ["Corporate website", "Careers page", "SEO"],
    tone: "surface",
  },
  {
    href: "/work/viseori",
    title: "VISEORI",
    description: "Project for a digital agency",
    cover: viseori,
    tags: ["Digital agency", "Lead generation"],
    tone: "accent",
  },
  {
    href: "/work/plantin-beauty",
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
      <WorkStack works={works} />
      <div className="flex flex-col md:items-start">
        <Button href="#work" variant="secondary" className="w-full md:w-auto">
          All work
        </Button>
      </div>
    </section>
  );
}
