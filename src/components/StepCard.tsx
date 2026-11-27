export interface StepCardProps {
  /** Номер кроку. */
  number: number;
  /** Заголовок кроку. */
  title: string;
  /**
   * Текст кроку. Завжди є в розмітці. Від `lg` з мишею видимий при наведенні
   * й фокусі; на вужчих екранах і на дотикових пристроях видимий завжди.
   */
  text: string;
}

/**
 * Картка кроку: номер угорі праворуч, заголовок, текст, що відкривається.
 */
export function StepCard({ number, title, text }: StepCardProps) {
  return (
    <div
      tabIndex={0}
      className="group flex h-full flex-col gap-3 rounded-card border border-line bg-canvas p-6 outline-ink transition-colors hover:border-ink-muted focus-visible:outline-2 focus-visible:outline-offset-2"
    >
      <span className="self-end font-text text-label text-ink-muted">
        {number}
      </span>
      <h3 className="font-display text-heading text-ink transition-colors group-hover:text-accent-deep group-focus-visible:text-accent-deep">
        {title}
      </h3>
      <p className="font-text text-body text-ink-muted transition-opacity motion-reduce:transition-none lg:pointer-fine:opacity-0 lg:group-hover:opacity-100 lg:group-focus-visible:opacity-100">
        {text}
      </p>
    </div>
  );
}
