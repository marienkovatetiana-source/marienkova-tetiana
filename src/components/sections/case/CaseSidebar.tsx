import { CaseContents } from "./CaseContents";
import { liveSiteHref } from "./CaseHero";

const facts = [
  { term: "Client", value: "Plantin Beauty Studio, Antwerp" },
  {
    term: "Industry",
    value: "Beauty: nails, lashes, permanent make-up, academy",
  },
  { term: "Year", value: "2026" },
  { term: "Role", value: "Research, UX/UI design, front-end" },
  { term: "Platform", value: "Responsive website" },
  {
    term: "Deliverables",
    value:
      "9 pages and flows, UI Kit, tokens, demo site",
  },
];

export const contents = [
  { id: "overview", label: "Overview" },
  { id: "challenge", label: "Challenge" },
  { id: "process", label: "Process" },
  { id: "decisions", label: "Decisions" },
  { id: "solution", label: "Solution" },
  { id: "uikit", label: "UI Kit" },
];

const focusRing =
  "outline-ink focus-visible:outline-2 focus-visible:outline-offset-2";

export function CaseSidebar() {
  return (
    <aside
      aria-label="Project details"
      className="flex flex-col gap-4 lg:sticky lg:top-section lg:w-1/3"
    >
      <div className="fold-corner relative flex flex-col gap-6 rounded-card bg-surface p-8">
        {/* A turned-down corner, like the sheets of the work cards. */}
        <span
          aria-hidden="true"
          className="fold-flap absolute right-0 top-0 bg-line"
        />
        <dl className="flex flex-col gap-4">
          {facts.map((fact) => (
            <div key={fact.term}>
              <dt className="font-display text-label text-ink-muted">
                {fact.term}
              </dt>
              <dd className="font-text text-body text-ink">{fact.value}</dd>
            </div>
          ))}
        </dl>
        <div className="flex flex-col gap-3">
          <a
            href={liveSiteHref}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex w-fit items-center gap-2 rounded-control font-display text-button text-ink hover:text-accent-deep ${focusRing}`}
          >
            plantin-beauty
            <svg
              aria-hidden="true"
              viewBox="0 0 14 14"
              fill="none"
              className="h-4 w-4"
            >
              <path
                d="M4 10L10 4M10 4H5M10 4V9"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="sr-only">(opens in a new tab)</span>
          </a>
          <a
            href="https://github.com/marienkovatetiana-source/plantin-beauty"
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex w-fit items-center gap-2 rounded-control font-display text-button text-ink hover:text-accent-deep ${focusRing}`}
          >
            Source on GitHub
            <svg
              aria-hidden="true"
              viewBox="0 0 14 14"
              fill="none"
              className="h-4 w-4"
            >
              <path
                d="M4 10L10 4M10 4H5M10 4V9"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </div>
      <CaseContents items={contents} />
    </aside>
  );
}
