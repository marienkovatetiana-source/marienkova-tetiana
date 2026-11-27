export interface StackCounterProps {
  /** Номер поточної картки, починаючи з 1. */
  current: number;
  /** Скільки всього карток. */
  total: number;
}

const pad = (value: number) => String(value).padStart(2, "0");

/**
 * Лічильник стосу «01 / 03». Прихований від скрінрідера: номери вже є в
 * картках.
 */
export function StackCounter({ current, total }: StackCounterProps) {
  return (
    <p aria-hidden="true" className="font-display text-display text-ink">
      {pad(current)}
      <span className="text-ink-muted"> / {pad(total)}</span>
    </p>
  );
}
