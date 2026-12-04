import type { Metadata } from "next";
import { CasePage } from "@/components/sections/case/CasePage";
import { viseoriCase } from "@/data/cases/viseori";

export const metadata: Metadata = {
  title: "VISEORI — case study | Tetiana Marienkova",
};

export default function ViseoriCase() {
  return <CasePage study={viseoriCase} />;
}
