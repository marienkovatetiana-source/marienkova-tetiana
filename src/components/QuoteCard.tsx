import type { ReactNode } from "react";

export interface QuoteCardProps {
  /** Quote text. */
  quote: string;
  /** The action under the quote, for example `Button variant="soft"`. */
  children?: ReactNode;
}

/**
 * A quote card: a large line and an action under it. Not clickable.
 */
export function QuoteCard({ quote, children }: QuoteCardProps) {
  return (
    <figure className="flex flex-col items-start gap-6 rounded-card border border-line bg-surface p-8">
      <blockquote className="font-display text-lead text-ink">
        {quote}
      </blockquote>
      {children}
    </figure>
  );
}
