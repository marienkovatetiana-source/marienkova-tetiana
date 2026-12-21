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
  /**
   * With a picture: the card opens it large. The picture becomes a button with
   * an icon (for the keyboard), a click anywhere on the card does the same.
   */
  onOpen?: () => void;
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
  onOpen,
}: StepCardProps) {
  const picture = image ? (
    <Image
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      className="h-auto w-full rounded-card border border-line"
    />
  ) : null;
  return (
    <div
      // With a button inside, the card itself needs no place in the tab order.
      tabIndex={onOpen ? undefined : 0}
      onClick={onOpen}
      className={`group flex h-full flex-col gap-3 rounded-card border border-line bg-canvas p-6 outline-ink transition-colors hover:border-ink-muted focus-visible:outline-2 focus-visible:outline-offset-2 ${onOpen ? "cursor-zoom-in" : ""} ${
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
      {picture && onOpen ? (
        <button
          type="button"
          aria-label={`View larger: ${title}. ${image?.alt ?? ""}`}
          className="relative cursor-zoom-in rounded-card outline-ink focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          {picture}
          <span
            aria-hidden="true"
            className="absolute bottom-3 right-3 grid h-8 w-8 place-items-center rounded-control bg-accent-deep text-accent"
          >
            <svg viewBox="0 0 14 14" fill="none" className="h-4 w-4">
              <path
                d="M8.5 2.5h3v3M11.5 2.5 8 6M5.5 11.5h-3v-3M2.5 11.5 6 8"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </button>
      ) : (
        picture
      )}
      {code ? (
        <pre
          aria-label={codeLabel}
          className="whitespace-pre-wrap break-words rounded-card bg-surface p-4 font-text text-caption text-ink"
        >
          {code}
        </pre>
      ) : null}
      <p className="font-text text-body text-ink-muted transition-opacity motion-reduce:transition-none lg:pointer-fine:opacity-0 lg:group-hover:opacity-100 lg:group-focus-visible:opacity-100 lg:group-focus-within:opacity-100">
        {text}
      </p>
    </div>
  );
}
