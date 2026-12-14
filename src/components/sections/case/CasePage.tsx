import type { CaseStudy } from "@/data/cases/types";
import { CaseBody } from "./CaseBody";
import { CaseContact } from "./CaseContact";
import { CaseHero } from "./CaseHero";
import { CaseNext } from "./CaseNext";
import { CaseNight } from "./CaseNight";

/**
 * The whole case study page, filled from the data of one case. `slug` is the
 * address of the case in the Keystatic admin; the next project comes from there.
 */
export function CasePage({ study, slug }: { study: CaseStudy; slug: string }) {
  return (
    <>
      <CaseHero {...study.hero} demo={study.demo} />
      <CaseBody study={study} />
      <CaseNight statement={study.statement} demo={study.demo} />
      <CaseNext slug={slug} />
      <CaseContact />
    </>
  );
}
