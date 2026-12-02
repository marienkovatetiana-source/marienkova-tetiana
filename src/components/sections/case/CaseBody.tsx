import { CaseChallenge } from "./CaseChallenge";
import { CaseDecisions } from "./CaseDecisions";
import { CaseOverview } from "./CaseOverview";
import { CaseProcess } from "./CaseProcess";
import { CaseSidebar } from "./CaseSidebar";
import { CaseSolution } from "./CaseSolution";
import { CaseUiKit } from "./CaseUiKit";

// Two columns: the left one is sticky from lg.
export function CaseBody() {
  return (
    <section
      id="case-body"
      className="flex flex-col gap-8 pb-section lg:flex-row lg:items-start"
    >
      <CaseSidebar />
      <div className="flex flex-col gap-section lg:w-2/3">
        <CaseOverview />
        <CaseChallenge />
        <CaseProcess />
        <CaseDecisions />
        <CaseSolution />
        <CaseUiKit />
      </div>
    </section>
  );
}
