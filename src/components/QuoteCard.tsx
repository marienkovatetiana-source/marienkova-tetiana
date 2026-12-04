import type { ReactNode } from "react";

export interface QuoteCardProps {
  /** Текст цитати. */
  quote: string;
  /** Дія під цитатою, наприклад `Button variant="soft"`. */
  children?: ReactNode;
}

/**
 * Картка-цитата: великий рядок і дія під ним. Не клікабельна.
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
