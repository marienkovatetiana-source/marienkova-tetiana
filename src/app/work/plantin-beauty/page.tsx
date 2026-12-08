import type { Metadata } from "next";
import { CasePage } from "@/components/sections/case/CasePage";
import { plantinCase } from "@/data/cases/plantin";

export const metadata: Metadata = {
  title: "Plantin Beauty Studio — booking website | Tetiana Marienkova",
  description:
    "UX/UI case study: a beauty salon website in Antwerp where clients choose a treatment, see the price and book online.",
  alternates: { canonical: "/work/plantin-beauty" },
};

export default function PlantinBeautyCase() {
  return <CasePage study={plantinCase} />;
}
