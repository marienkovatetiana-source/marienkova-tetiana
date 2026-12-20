import type { Ai } from "@/data/cases/types";
import { Reveal } from "../Reveal";
import { CaseCells } from "./CaseCells";
import { CaseHeading } from "./CaseHeading";

export function CaseAi({
  number,
  title,
  tools,
  prompts,
  note,
  misses,
}: Ai & { number: string }) {
  return (
    <article id="ai" className="flex scroll-mt-section flex-col gap-6">
      <CaseHeading label={`${number} · Working with AI`} title={title} />
      <CaseCells cells={tools} columns={2} />
      {prompts.map((item) => (
        <Reveal
          key={item.title}
          className="flex flex-col gap-4 rounded-card bg-surface p-6"
        >
          <h3 className="font-display text-heading text-ink">{item.title}</h3>
          {/* A dialogue: my messages on the right in lime, the answer on the left. */}
          <dl className="flex flex-col gap-3">
            <div className="flex w-11/12 flex-col gap-2 self-end rounded-card bg-accent p-4">
              <dt className="font-display text-label text-ink">My prompt</dt>
              <dd className="font-text text-body text-ink">{item.prompt}</dd>
            </div>
            <div className="flex w-5/6 flex-col gap-2 self-start rounded-card border border-line bg-canvas p-4">
              <dt className="font-display text-label text-ink-muted">
                What I got
              </dt>
              <dd className="font-text text-body text-ink">{item.got}</dd>
            </div>
            <div className="flex w-5/6 flex-col gap-2 self-end rounded-card bg-accent/40 p-4">
              <dt className="font-display text-label text-ink">
                What I changed
              </dt>
              <dd className="font-text text-body text-ink">{item.changed}</dd>
            </div>
          </dl>
        </Reveal>
      ))}
      {note ? (
        <p className="font-text text-caption text-ink-muted">{note}</p>
      ) : null}
      <h3 className="font-display text-heading text-ink">
        Where AI did not help
      </h3>
      <CaseCells cells={misses} columns={2} />
    </article>
  );
}
