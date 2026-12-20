import Image from "next/image";
import Link from "next/link";
import type { StaticImageData } from "next/image";
import laptopFrame from "@/assets/laptop-frame.webp";
import { Tag } from "./Tag";

export interface WorkCardProps {
  /**
   * Project title.
   */
  title: string;
  /**
   * Short description: the type of project in one line.
   */
  description: string;
  /**
   * The cover. A design image: import from `assets`. A cover from the
   * admin: `{ src, width, height }` with the real size of the file in
   * `public/images/work/`.
   */
  cover: StaticImageData;
  /**
   * Alt text of the cover. Empty by default: the cover is
   * decorative, because the title is already in the link text.
   * @default ""
   */
  coverAlt?: string;
  /**
   * Role in the project. Shown at the bottom with the year.
   */
  role?: string;
  /**
   * Year of the project. Shown at the bottom with the role.
   */
  year?: number;
  /**
   * Where the card leads (the case page).
   */
  href: string;
  /**
   * Layout: `stacked` is cover above text; `wide` puts them side by side`
   * from `lg`; `sheet` is a card with a folded corner,
   * coloured background and tags; `sheet-wide` is the same, but from
   * `lg` the text is left and the cover right (for a full-width card).
   * @default "stacked"
   */
  layout?: "stacked" | "wide" | "sheet" | "sheet-wide";
  /**
   * Sheet background. Works with `layout="sheet"` and `"sheet-wide"`.
   * @default "surface"
   */
  tone?: "surface" | "accent" | "ink";
  /**
   * Tags at the bottom of the sheet. Works with `layout="sheet"` and `"sheet-wide"`.
   */
  tags?: string[];
  /**
   * Show the cover on a laptop screen. The cover is a normal screenshot
   * of the site (about 16:10), the laptop frame stands still on top.
   * The card draws no grey plate: the screen is as wide as the content,
   * the base reaches the card edges. The screenshot inside drifts
   * on scroll, like a normal cover. Works with `layout="sheet"` and
   * `"sheet-wide"`.
   * @default false
   */
  mockup?: boolean;
}

// Where the screen lies in laptop-frame.webp, in percent of the picture. The
// frame is one fixed file in assets; change these numbers with the file.
const laptopScreen = {
  left: "7.086%",
  top: "3.953%",
  width: "85.829%",
  height: "85.349%",
};

const sheetTones = {
  surface: "bg-surface text-ink",
  accent: "bg-accent text-ink",
  ink: "bg-ink text-canvas",
};

function Arrow() {
  return (
    <svg
      viewBox="0 0 14 14"
      fill="none"
      className="h-4 w-4 transition-transform duration-200 ease-out group-hover:rotate-45 group-focus-visible:rotate-45"
    >
      <path
        d="M4 10L10 4M10 4H5M10 4V9"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * A work card: cover, title, short description. The whole card is one
 * link. `rounded-card` corners, cover in `aspect-cover`,
 * a round arrow icon on the cover (`accent` glass, `accent-deep` colour).
 */
export function WorkCard({
  title,
  description,
  cover,
  coverAlt = "",
  href,
  layout = "stacked",
  tone = "surface",
  tags = [],
  role,
  year,
  mockup = false,
}: WorkCardProps) {
  const meta = [role, year].filter(Boolean).join(" · ");
  if (layout === "sheet" || layout === "sheet-wide") {
    const side = layout === "sheet-wide";
    const dark = tone === "ink";
    const muted = dark
      ? "text-canvas/70"
      : tone === "accent"
        ? "text-ink/70"
        : "text-ink-muted";
    return (
      <Link
        href={href}
        className="group flex h-full flex-col rounded-card outline-ink focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        {/* The fold clips its element, so the focus outline stays on the link. */}
        <div
          className={`fold-corner relative flex flex-1 flex-col gap-4 rounded-card p-6 transition-transform duration-200 ease-out group-hover:-translate-y-2 group-focus-visible:-translate-y-2 group-active:translate-y-0 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0 motion-reduce:group-focus-visible:translate-y-0 ${sheetTones[tone]}`}
        >
          <span
            aria-hidden="true"
            className={`fold-flap absolute right-0 top-0 ${dark ? "bg-ink-muted" : "bg-line"}`}
          />
          {/* In the wide sheet the cover moves to the right from `lg`. */}
          <div
            className={`flex flex-1 flex-col gap-4 ${side ? "lg:flex-row lg:items-stretch lg:gap-8" : ""}`}
          >
            <div
              className={
                side
                  ? "contents lg:flex lg:w-1/2 lg:flex-col lg:gap-4"
                  : "contents"
              }
            >
              <h3 className="pr-8 font-display text-heading md:text-section">
                {title}
              </h3>
              <p className={`font-text text-body ${muted}`}>{description}</p>
              <div className="order-last mt-auto flex items-end justify-between gap-4">
                <ul className="flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <li key={tag}>
                      <Tag tone={dark ? "dark" : "light"}>{tag}</Tag>
                    </li>
                  ))}
                </ul>
                <span
                  aria-hidden="true"
                  className={`grid h-8 w-8 flex-none place-items-center rounded-control ${
                    dark
                      ? "bg-accent text-accent-deep"
                      : "bg-accent-deep text-accent"
                  }`}
                >
                  <Arrow />
                </span>
              </div>
              {meta ? (
                <p className={`order-last font-text text-label ${muted}`}>
                  {meta}
                </p>
              ) : null}
            </div>
            {/* The side cover stays clear of the folded corner. */}
            <div className={side ? "lg:w-1/2 lg:pt-6" : ""}>
              {mockup ? (
                /* The laptop has no plate: the screen is as wide as the card
                   content, the base bleeds over the card padding to its edges.
                   The frame stands still, the screenshot drifts inside it. */
                <div className="relative -mx-6 mb-2">
                  <Image
                    src={laptopFrame}
                    alt=""
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="pointer-events-none relative z-10 h-auto w-full"
                  />
                  <div
                    className="laptop-screen absolute overflow-hidden bg-line"
                    style={laptopScreen}
                  >
                    <Image
                      src={cover}
                      alt={coverAlt}
                      fill
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      className="object-cover object-top"
                    />
                  </div>
                </div>
              ) : (
                <div className="relative aspect-cover overflow-hidden rounded-card bg-line">
                  <Image
                    src={cover}
                    alt={coverAlt}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover object-top"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </Link>
    );
  }

  const wide = layout === "wide";

  return (
    <Link
      href={href}
      className={`group flex flex-col gap-4 rounded-card border border-line bg-surface p-3 outline-ink transition-colors duration-200 ease-out hover:border-ink-muted active:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 ${
        wide ? "lg:flex-row lg:items-center lg:gap-6" : ""
      }`}
    >
      <div
        className={`relative aspect-cover overflow-hidden rounded-card bg-line ${
          wide ? "lg:w-2/3 lg:flex-none" : ""
        }`}
      >
        <Image
          src={cover}
          alt={coverAlt}
          fill
          sizes={
            wide
              ? "(min-width: 1024px) 66vw, 100vw"
              : "(min-width: 1024px) 33vw, 100vw"
          }
          className="object-cover object-top"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-3 left-3 grid h-8 w-8 place-items-center rounded-control border border-canvas/50 bg-accent/75 text-accent-deep backdrop-blur-glass transition-colors duration-200 ease-out group-hover:bg-accent-deep/85 group-hover:text-accent group-focus-visible:bg-accent-deep/85 group-focus-visible:text-accent"
        >
          <Arrow />
        </span>
      </div>
      <div className="flex flex-col gap-2 px-2 pb-2">
        <h3 className="font-display text-heading text-ink group-hover:underline">
          {title}
        </h3>
        <p className="font-text text-body text-ink-muted">{description}</p>
        {meta ? (
          <p className="font-text text-label text-ink-muted">{meta}</p>
        ) : null}
      </div>
    </Link>
  );
}
