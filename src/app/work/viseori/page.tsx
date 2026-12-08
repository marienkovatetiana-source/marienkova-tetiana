import type { Metadata } from "next";
import { CasePage } from "@/components/sections/case/CasePage";
import { viseoriCase } from "@/data/cases/viseori";

export const metadata: Metadata = {
  title: "VISEORI — digital agency website | Tetiana Marienkova",
  description:
    "UX/UI case study: a digital agency website that brings six services, their prices and case studies into one clear structure.",
  alternates: { canonical: "/work/viseori" },
};

export default function ViseoriCase() {
  return <CasePage study={viseoriCase} />;
}
