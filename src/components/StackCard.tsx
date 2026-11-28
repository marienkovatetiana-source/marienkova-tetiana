import type { ReactNode } from "react";

export interface StackCardProps {
  /** Номер картки, наприклад «01». Без нього номера немає. */
  number?: string;
  /** Заголовок. */
  title: string;
  /** Текст під заголовком. */
  text?: string;
  /**
   * `surface` — звичайна картка, `accent` — картка-заклик, `ink` — темна
   * картка-акцент.
   * @default "surface"
   */
  tone?: "surface" | "accent" | "ink";
  /** Дія внизу, наприклад `Button`. */
  children?: ReactNode;
}

/**
 * Картка стосу. Липкість і накладання задає секція.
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
