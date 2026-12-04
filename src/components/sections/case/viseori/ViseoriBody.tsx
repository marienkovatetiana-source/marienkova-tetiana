import { ViseoriChallenge } from "./ViseoriChallenge";
import { ViseoriDecisions } from "./ViseoriDecisions";
import { ViseoriOverview } from "./ViseoriOverview";
import { ViseoriProcess } from "./ViseoriProcess";
import { ViseoriSidebar } from "./ViseoriSidebar";
import { ViseoriSolution } from "./ViseoriSolution";
import { ViseoriUiKit } from "./ViseoriUiKit";

// Two columns: the left one is sticky from lg.
export function ViseoriBody() {
  return (
    <section
      id="case-body"
      className="flex flex-col gap-8 pb-section lg:flex-row lg:items-start"
    >
      <ViseoriSidebar />
      <div className="flex flex-col gap-section lg:w-2/3">
        <ViseoriOverview />
        <ViseoriChallenge />
        <ViseoriProcess />
        <ViseoriDecisions />
        <ViseoriSolution />
        <ViseoriUiKit />
      </div>
    </section>
  );
}
