export interface StackCounterProps {
  /** Number of the current card, starting at 1. */
  current: number;
  /** How many cards there are. */
  total: number;
}

const pad = (value: number) => String(value).padStart(2, "0");

/**
 * A stack counter "01 / 03". Hidden from screen readers: the numbers are
 * already on the cards.
 */
export function StackCounter({ current, total }: StackCounterProps) {
  return (
    <p aria-hidden="true" className="font-display text-display text-ink">
      {pad(current)}
      <span className="text-ink-muted"> / {pad(total)}</span>
    </p>
  );
}
