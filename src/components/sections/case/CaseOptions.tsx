import type { CSSProperties } from "react";
import type { CaseStudy } from "@/data/cases/types";
import { Reveal } from "../Reveal";

/**
 * The options of one decision side by side, each as a path. Drawn in the
 * client's brand colors from the case entry; without them, in the site colors.
 */
export function CaseOptions({
  items,
  colors,
  note,
}: NonNullable<CaseStudy["decisions"]["options"]>) {
  const ink = colors?.ink || "var(--color-ink)";
  const accent = colors?.accent || "var(--color-ink)";
  const accentText = colors?.accentText || "var(--color-accent-deep)";
  const surface = colors?.surface || "var(--color-surface)";
  const line = colors?.line || "var(--color-line)";
  const card = colors?.card || "var(--color-canvas)";
  const step = colors?.step || ink;
  const onStep: CSSProperties = {
    backgroundColor: step,
    borderColor: step,
    color: colors?.stepText || "var(--color-canvas)",
  };
  const onSurface: CSSProperties = {
    backgroundColor: surface,
    borderColor: line,
    color: ink,
  };
  return (
    <Reveal className="flex flex-col gap-4">
      <ul
        className="grid grid-cols-1 gap-4 rounded-card p-4 md:grid-cols-2"
        style={{ backgroundColor: surface }}
      >
        {items.map((option) => (
          <li
            key={option.title}
            className="flex flex-col gap-4 rounded-card border-2 p-6"
            style={{
              backgroundColor: card,
              borderColor: option.chosen ? accent : line,
              color: ink,
            }}
          >
            <div className="flex flex-col gap-2">
              <p
                className="font-display text-label"
                style={{ color: option.chosen ? accentText : ink }}
              >
                {option.label}
              </p>
              <h3 className="font-display text-heading">{option.title}</h3>
            </div>
            <ol className="flex flex-col gap-2">
              {option.steps.map((step, index) => (
                <li key={step} className="flex flex-col items-center gap-2">
                  {index > 0 ? (
                    <span
                      aria-hidden="true"
                      style={{ color: option.chosen ? accentText : ink }}
                    >
                      ↓
                    </span>
                  ) : null}
                  <span
                    className="w-full rounded-control border px-4 py-3 text-center font-display text-label"
                    style={option.chosen ? onStep : onSurface}
                  >
                    {step}
                  </span>
                </li>
              ))}
            </ol>
            {option.points?.length ? (
              <ul className="flex list-disc flex-col gap-2 pl-4 font-text text-caption">
                {option.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            ) : null}
          </li>
        ))}
      </ul>
      {note ? (
        <p className="font-text text-caption text-ink-muted">{note}</p>
      ) : null}
    </Reveal>
  );
}
