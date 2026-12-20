import type { ReactNode } from "react";

export interface StackCardProps {
  /** Card number, for example "01". Without it there is no number. */
  number?: string;
  /** Title. */
  title: string;
  /** Text under the title. */
  text?: string;
  /**
   * `surface`: a normal card, `accent`: a call to action, `ink`: a dark
   * accent card.
   * @default "surface"
   */
  tone?: "surface" | "accent" | "ink";
  /** The action at the bottom, for example `Button`. */
  children?: ReactNode;
}

/**
 * A stack card. The section handles sticking and overlap.
 */
const tones = {
  surface: "bg-surface",
  accent: "bg-accent",
  ink: "surface-night",
};

export function StackCard({
  number,
  title,
  text,
  tone = "surface",
  children,
}: StackCardProps) {
  return (
    <article
      className={`flex flex-1 flex-col items-start gap-4 rounded-card border border-line p-8 ${tones[tone]}`}
    >
      {number ? (
        <p className="font-display text-heading text-ink-muted md:text-display">
          {number}
        </p>
      ) : null}
      <h3 className="font-display text-heading text-ink">{title}</h3>
      {text ? <p className="font-text text-body text-ink">{text}</p> : null}
      {children}
    </article>
  );
}
