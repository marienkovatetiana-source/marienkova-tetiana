import type { Metadata } from "next";
import { CasePage } from "@/components/sections/case/CasePage";
import { plantinCase } from "@/data/cases/plantin";

export const metadata: Metadata = {
  title: "Plantin Beauty Studio — case study | Tetiana Marienkova",
};

export default function PlantinBeautyCase() {
  return <CasePage study={plantinCase} />;
}
