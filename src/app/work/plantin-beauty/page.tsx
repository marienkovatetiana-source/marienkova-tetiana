import type { Metadata } from "next";
import { CaseBody } from "@/components/sections/case/CaseBody";
import { CaseContact } from "@/components/sections/case/CaseContact";
import { CaseHero } from "@/components/sections/case/CaseHero";
import { CaseNext } from "@/components/sections/case/CaseNext";
import { CaseNight } from "@/components/sections/case/CaseNight";

export const metadata: Metadata = {
  title: "Plantin Beauty Studio — case study | Tetiana Marienkova",
};

export default function PlantinBeautyCase() {
  return (
    <>
      <CaseHero />
      <CaseBody />
      <CaseNight />
      <CaseNext />
      <CaseContact />
    </>
  );
}
