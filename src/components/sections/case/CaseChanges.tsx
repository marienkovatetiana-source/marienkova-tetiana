import type { Changes } from "@/data/cases/types";
import { CaseHeading } from "./CaseHeading";

// As in Challenge: each next card sits a little lower in the sticky stack.
const offsets = [
  "md:pb-8",
  "md:pt-2 md:pb-6",
  "md:pt-4 md:pb-4",
  "md:pt-6 md:pb-2",
  "md:pt-8",
];

export function CaseChanges({
  number,
  title,
  rows,
}: Changes & { number: string }) {
  return (
    <article id="changes" className="flex scroll-mt-section flex-col gap-6">
      <CaseHeading label={`${number} · Plan vs site`} title={title} />
      <ol className="flex flex-col gap-6 md:gap-0">
        {rows.map((row, index) => (
          <li
            key={row.topic}
            className={`flex flex-col md:sticky md:top-section ${offsets[index] ?? ""}`}
          >
            <div className="surface-night flex flex-col gap-4 rounded-card border border-line p-8 shadow-soft">
              <h3 className="font-display text-heading text-ink">
                {row.topic}
              </h3>
              <dl className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="flex flex-col gap-2 rounded-card bg-surface p-4">
                  <dt className="font-display text-label text-ink-muted">
                    Planned
                  </dt>
                  <dd className="font-text text-body text-ink-muted">
                    {row.planned}
                  </dd>
                </div>
                <div className="flex flex-col gap-2 rounded-card bg-surface p-4">
                  <dt className="font-display text-label text-ink-muted">
                    On the site
                  </dt>
                  <dd className="font-text text-body text-ink">{row.now}</dd>
                </div>
                <div className="flex flex-col gap-2 rounded-card bg-accent p-4 md:col-span-2">
                  <dt className="font-display text-label text-canvas">Why</dt>
                  <dd className="font-text text-body text-canvas">{row.why}</dd>
                </div>
              </dl>
            </div>
          </li>
        ))}
      </ol>
    </article>
  );
}
