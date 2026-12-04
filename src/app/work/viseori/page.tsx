import type { Metadata } from "next";
import { CaseContact } from "@/components/sections/case/CaseContact";
import { ViseoriBody } from "@/components/sections/case/viseori/ViseoriBody";
import {
  ViseoriNext,
  ViseoriNight,
} from "@/components/sections/case/viseori/ViseoriEnd";
import { ViseoriHero } from "@/components/sections/case/viseori/ViseoriHero";

export const metadata: Metadata = {
  title: "VISEORI — case study | Tetiana Marienkova",
};

export default function ViseoriCase() {
  return (
    <>
      <ViseoriHero />
      <ViseoriBody />
      <ViseoriNight />
      <ViseoriNext />
      <CaseContact />
    </>
  );
}
