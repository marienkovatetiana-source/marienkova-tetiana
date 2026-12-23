import { Fragment } from "react";
import type { CaseRender, SectionName } from "@/data/cases/types";
import { Reveal } from "../Reveal";
import { WorkTextPart } from "../WorkMarkdoc";
import { CaseAi } from "./CaseAi";
import { CaseBeforeAfter } from "./CaseBeforeAfter";
import { CaseChallenge } from "./CaseChallenge";
import { CaseChanges } from "./CaseChanges";
import { CaseDecisions } from "./CaseDecisions";
import { CaseOverview } from "./CaseOverview";
import { CaseProcess } from "./CaseProcess";
import { CaseResults } from "./CaseResults";
import { CaseSidebar } from "./CaseSidebar";
import { CaseSolution } from "./CaseSolution";
import { CaseUiKit } from "./CaseUiKit";

// The name in the list of sections beside the page. The address of a section
// (`#uikit`) is the name of its block.
const labels: Record<SectionName, string> = {
  overview: "Overview",
  challenge: "Challenge",
  process: "Process",
  decisions: "Decisions",
  solution: "Solution",
  uikit: "UI Kit",
  changes: "Plan vs site",
  beforeafter: "Before and after",
  ai: "Working with AI",
  results: "Results",
};

// Two columns: the left one is sticky from lg. The right one follows the
// order of the case text in the admin: ready blocks, and the free text and
// pictures between them. The blocks are numbered by their place.
export function CaseBody({
  study,
  slug,
  preview = false,
}: {
  study: CaseRender;
  slug: string;
  preview?: boolean;
}) {
  const blocks = study.segments.flatMap((segment) =>
    segment.kind === "block" ? [segment.name] : [],
  );
  const contents = blocks.map((name) => ({ id: name, label: labels[name] }));
  const numbers = (name: SectionName) =>
    String(blocks.indexOf(name) + 1).padStart(2, "0");

  function block(name: SectionName) {
    const number = numbers(name);
    switch (name) {
      case "overview":
        return (
          study.overview && <CaseOverview number={number} {...study.overview} />
        );
      case "challenge":
        return (
          study.challenge && (
            <CaseChallenge number={number} {...study.challenge} />
          )
        );
      case "process":
        return (
          study.process && <CaseProcess number={number} {...study.process} />
        );
      case "decisions":
        return (
          study.decisions && (
            <CaseDecisions number={number} {...study.decisions} />
          )
        );
      case "solution":
        return (
          study.solution && <CaseSolution number={number} {...study.solution} />
        );
      case "uikit":
        return study.uiKit && <CaseUiKit number={number} {...study.uiKit} />;
      case "changes":
        return (
          study.changes && <CaseChanges number={number} {...study.changes} />
        );
      case "beforeafter":
        return (
          study.beforeAfter && (
            <CaseBeforeAfter number={number} {...study.beforeAfter} />
          )
        );
      case "ai":
        return study.ai && <CaseAi number={number} {...study.ai} />;
      case "results":
        return (
          study.results && <CaseResults number={number} {...study.results} />
        );
    }
  }

  return (
    <section
      id="case-body"
      className="flex flex-col gap-8 pb-section lg:flex-row lg:items-start"
    >
      <CaseSidebar
        {...study.sidebar}
        siteHref={study.sidebar.siteHref ?? study.demo.href}
        contents={contents}
      />
      <div className="flex flex-col gap-section lg:w-2/3">
        {study.segments.map((segment) =>
          segment.kind === "block" ? (
            <Fragment key={segment.name}>{block(segment.name)}</Fragment>
          ) : (
            <Reveal key={`${segment.from}-${segment.to}`}>
              <WorkTextPart
                slug={slug}
                from={segment.from}
                to={segment.to}
                preview={preview}
              />
            </Reveal>
          ),
        )}
      </div>
    </section>
  );
}
