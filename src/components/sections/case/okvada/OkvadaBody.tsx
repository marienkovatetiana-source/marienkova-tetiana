import { CaseChallenge } from "./OkvadaChallenge";
import { OkvadaDecisions } from "./OkvadaDecisions";
import { OkvadaNextSteps } from "./OkvadaNextSteps";
import { OkvadaOverview } from "./OkvadaOverview";
import { OkvadaProcess } from "./OkvadaProcess";
import { OkvadaSidebar } from "./OkvadaSidebar";
import { OkvadaSolution } from "./OkvadaSolution";
import { OkvadaUiKit } from "./OkvadaUiKit";

// Two columns: the left one is sticky from lg.
export function OkvadaBody() {
  return (
    <section
      id="case-body"
      className="flex flex-col gap-8 pb-section lg:flex-row lg:items-start"
    >
      <OkvadaSidebar />
      <div className="flex flex-col gap-section lg:w-2/3">
        <OkvadaOverview />
        <CaseChallenge />
        <OkvadaProcess />
        <OkvadaDecisions />
        <OkvadaSolution />
        <OkvadaUiKit />
        <OkvadaNextSteps />
      </div>
    </section>
  );
}
