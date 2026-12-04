import type { CaseStudy } from "@/data/cases/types";
import { CaseBody } from "./CaseBody";
import { CaseContact } from "./CaseContact";
import { CaseHero } from "./CaseHero";
import { CaseNext } from "./CaseNext";
import { CaseNight } from "./CaseNight";

/** The whole case study page, filled from the data of one case. */
export function CasePage({ study }: { study: CaseStudy }) {
  return (
    <>
      <CaseHero {...study.hero} demo={study.demo} />
      <CaseBody study={study} />
      <CaseNight statement={study.statement} demo={study.demo} />
      <CaseNext {...study.next} />
      <CaseContact />
    </>
  );
}
