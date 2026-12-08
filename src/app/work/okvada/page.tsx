import type { Metadata } from "next";
import { CasePage } from "@/components/sections/case/CasePage";
import { okvadaCase } from "@/data/cases/okvada";

export const metadata: Metadata = {
  title: "OKVADA — freight company website | Tetiana Marienkova",
  description:
    "UX/UI case study: a road freight company website that wins the trust of business clients and recruits truck drivers.",
  alternates: { canonical: "/work/okvada" },
};

export default function OkvadaCase() {
  return <CasePage study={okvadaCase} />;
}
