import Image from "next/image";
import type { StaticImageData } from "next/image";

export interface StepCardProps {
  /** Step number. */
  number: number;
  /** Step title. */
  title: string;
  /**
   * Step text. Always in the markup. From `lg` with a mouse it shows on hover
   * and focus; on narrower screens and touch devices it is always visible.
   */
  text: string;
  /**
   * A picture between title and text (for example a Figma frame). An
   * imported image needs no `width` and `height`, a string address
   * requires them. `alt` says what is in the picture.
   */
  image?: {
    src: StaticImageData | string;
    alt: string;
    width?: number;
    height?: number;
  };
  /**
   * A code snippet between title and text. Lines are split by line breaks.
   * `codeLabel` is the accessible name of the block.
   */
  code?: string;
  codeLabel?: string;
  /**
   * `canvas`: a light card, `ink`: a dark one (`surface-night`).
   * @default "canvas"
   */
  tone?: "canvas" | "ink";
}

/**
 * A step card: number at the top right, title, optional picture or
 * code, text that opens.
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
