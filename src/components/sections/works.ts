// The projects shown on the home page and on `/work`.
import type { StaticImageData } from "next/image";
import okvada from "@/assets/okvada-cover.jpg";
import plantin from "@/assets/plantin-cover.jpg";
import viseori from "@/assets/viseori-cover.jpg";
export const works: {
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
