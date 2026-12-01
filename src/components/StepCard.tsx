import Image from "next/image";
import type { StaticImageData } from "next/image";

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
  /**
   * Картинка між заголовком і текстом (наприклад, кадр з Figma). Для
   * імпортованої картинки `width` і `height` не потрібні, для адреси
   * рядком обов'язкові. `alt` описує, що на картинці.
   */
  image?: {
    src: StaticImageData | string;
    alt: string;
    width?: number;
    height?: number;
  };
  /**
   * Уривок коду між заголовком і текстом. Рядки розділяються переносом.
   * `codeLabel` — доступна назва блоку.
   */
  code?: string;
  codeLabel?: string;
  /**
   * `canvas` — світла картка, `ink` — темна (`surface-night`).
   * @default "canvas"
   */
  tone?: "canvas" | "ink";
}

/**
 * Картка кроку: номер угорі праворуч, заголовок, необов'язкові картинка чи
 * код, текст, що відкривається.
 */
export function StepCard({
  number,
  title,
  text,
  image,
  code,
  codeLabel,
  tone = "canvas",
}: StepCardProps) {
  return (
    <div
      tabIndex={0}
      className={`group flex h-full flex-col gap-3 rounded-card border border-line bg-canvas p-6 outline-ink transition-colors hover:border-ink-muted focus-visible:outline-2 focus-visible:outline-offset-2 ${
        tone === "ink" ? "surface-night" : ""
      }`}
    >
      <span className="self-end font-text text-label text-ink-muted">
        {number}
      </span>
      <h3
        className={`font-display text-heading text-ink transition-colors ${
          tone === "ink"
            ? "group-hover:text-accent group-focus-visible:text-accent"
            : "group-hover:text-accent-deep group-focus-visible:text-accent-deep"
        }`}
      >
        {title}
      </h3>
      {image ? (
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          className="h-auto w-full rounded-card border border-line"
        />
      ) : null}
      {code ? (
        <pre
          aria-label={codeLabel}
          className="whitespace-pre-wrap break-words rounded-card bg-surface p-4 font-text text-caption text-ink"
        >
          {code}
        </pre>
      ) : null}
      <p className="font-text text-body text-ink-muted transition-opacity motion-reduce:transition-none lg:pointer-fine:opacity-0 lg:group-hover:opacity-100 lg:group-focus-visible:opacity-100">
        {text}
      </p>
    </div>
  );
}
