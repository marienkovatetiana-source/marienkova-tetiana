import type { CaseStudy } from "@/data/cases/types";
import { CaseChallenge } from "./CaseChallenge";
import { CaseDecisions } from "./CaseDecisions";
import { CaseOverview } from "./CaseOverview";
import { CaseProcess } from "./CaseProcess";
import { CaseSidebar } from "./CaseSidebar";
import { CaseSolution } from "./CaseSolution";
import { CaseUiKit } from "./CaseUiKit";

// Two columns: the left one is sticky from lg.
export function CaseBody({ study }: { study: CaseStudy }) {
  return (
    <section
      id="case-body"
      className="flex flex-col gap-8 pb-section lg:flex-row lg:items-start"
    >
      <CaseSidebar {...study.sidebar} siteHref={study.demo.href} />
      <div className="flex flex-col gap-section lg:w-2/3">
        <CaseOverview {...study.overview} />
        <CaseChallenge {...study.challenge} />
        <CaseProcess {...study.process} />
        <CaseDecisions {...study.decisions} />
        <CaseSolution {...study.solution} />
        <CaseUiKit {...study.uiKit} />
      </div>
    </section>
  );
}
