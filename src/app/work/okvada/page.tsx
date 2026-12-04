import type { Metadata } from "next";
import { CaseContact } from "@/components/sections/case/CaseContact";
import { OkvadaBody } from "@/components/sections/case/okvada/OkvadaBody";
import {
  OkvadaNext,
  OkvadaNight,
} from "@/components/sections/case/okvada/OkvadaEnd";
import { OkvadaHero } from "@/components/sections/case/okvada/OkvadaHero";

export const metadata: Metadata = {
  title: "OKVADA — case study | Tetiana Marienkova",
};

export default function OkvadaCase() {
  return (
    <>
      <OkvadaHero />
      <OkvadaBody />
      <OkvadaNight />
      <OkvadaNext />
      <CaseContact />
    </>
  );
}
