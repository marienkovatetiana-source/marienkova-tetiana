import type { Metadata } from "next";
import { CasePage } from "@/components/sections/case/CasePage";
import { okvadaCase } from "@/data/cases/okvada";

export const metadata: Metadata = {
  title: "OKVADA — case study | Tetiana Marienkova",
};

export default function OkvadaCase() {
  return <CasePage study={okvadaCase} />;
}
