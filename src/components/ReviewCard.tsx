"use client";

import { useId, useRef, useState } from "react";
import { Button } from "./Button";

export interface ReviewCardProps {
  /**
   * Головна думка відгуку: одна-дві фрази, дослівно з тексту. Показується
   * крупно в лапках.
   */
  highlight: string;
  /**
   * Повний текст відгуку. Порожній рядок у тексті починає новий абзац.
   */
  quote: string;
  /**
   * Ім'я автора відгуку.
   */
  name: string;
  /**
   * Роль автора: посада й компанія чи тип бізнесу.
   */
  role: string;
  /**
   * Адреса, де відгук можна перевірити (рекомендація на LinkedIn). Без неї
   * посилання немає.
   */
  sourceHref?: string;
}

/**
 * Картка відгуку замовника: крупна цитата, ім'я, роль і повний текст. Менше
 * `md` повний текст згорнутий і відкривається кнопкою.
 * Заливка `surface`, межа `line`, кути `rounded-card`.
 */
export function ReviewCard({
  highlight,
  quote,
  name,
  role,
  sourceHref,
}: ReviewCardProps) {
  const [open, setOpen] = useState(false);
  const cardRef = useRef<HTMLElement>(null);
  const quoteId = useId();

  function toggle() {
    // After closing a long text the top of the card can be above the screen.
    if (
      open &&
      cardRef.current &&
      cardRef.current.getBoundingClientRect().top < 0
    ) {
      requestAnimationFrame(() => cardRef.current?.scrollIntoView());
    }
    setOpen(!open);
  }

  return (
    <figure
      ref={cardRef}
      className="flex h-full scroll-mt-section flex-col gap-6 rounded-card border border-line bg-surface p-6"
    >
      <blockquote className="font-display text-lead text-ink">
        &ldquo;{highlight}&rdquo;
      </blockquote>
      {/* From `md` the link stands beside the author, so the card is no taller. */}
      <figcaption className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between md:gap-4">
        <div className="flex flex-col gap-2">
          <span className="font-display text-label text-ink">{name}</span>
          <span className="font-text text-caption text-ink-muted">{role}</span>
        </div>
        {sourceHref ? (
          // The negative margin lines the text of the ghost button up with the card text.
          <div className="-ml-6 flex md:-mr-6 md:ml-0">
            <Button
              href={sourceHref}
              variant="ghost"
              target="_blank"
              rel="noreferrer"
            >
              View on LinkedIn
              <span className="sr-only">
                : recommendation from {name}, opens in a new tab
              </span>
            </Button>
          </div>
        ) : null}
      </figcaption>
      <blockquote
        id={quoteId}
        className={`whitespace-pre-line border-t border-line pt-6 font-text text-body text-ink ${
          open ? "" : "hidden md:block"
        }`}
      >
        {quote}
      </blockquote>
      <div className="flex flex-col md:hidden">
        <Button
          variant="secondary"
          aria-expanded={open}
          aria-controls={quoteId}
          onClick={toggle}
          className="w-full"
        >
          {open ? "Show less" : "Read full review"}
          <span className="sr-only"> from {name}</span>
        </Button>
      </div>
    </figure>
  );
}
