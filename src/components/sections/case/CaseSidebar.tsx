import type { CaseStudy } from "@/data/cases/types";
import { CaseContents } from "./CaseContents";

const contents = [
  { id: "overview", label: "Overview" },
  { id: "challenge", label: "Challenge" },
  { id: "process", label: "Process" },
  { id: "decisions", label: "Decisions" },
  { id: "solution", label: "Solution" },
  { id: "uikit", label: "UI Kit" },
];

const focusRing =
  "outline-ink focus-visible:outline-2 focus-visible:outline-offset-2";

export function CaseSidebar({
  facts,
  siteName,
  siteHref,
  sourceHref,
}: CaseStudy["sidebar"] & { siteHref: string }) {
  const links = [
    { label: siteName, href: siteHref },
    { label: "Source on GitHub", href: sourceHref },
  ];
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
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex w-fit items-center gap-2 rounded-control font-display text-button text-ink hover:text-accent-deep ${focusRing}`}
            >
              {link.label}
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
          ))}
        </div>
      </div>
      <CaseContents items={contents} />
    </aside>
  );
}
