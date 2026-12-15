import Image from "next/image";
import Link from "next/link";
import type { StaticImageData } from "next/image";
import laptopFrame from "@/assets/laptop-frame.webp";
import { Tag } from "./Tag";

export interface WorkCardProps {
  /**
   * Назва роботи.
   */
  title: string;
  /**
   * Короткий опис: тип проєкту одним рядком.
   */
  description: string;
  /**
   * Обкладинка. Картинка дизайну: імпорт з теки `assets`. Обкладинка кейсу з
   * адмінки: об'єкт `{ src, width, height }` з реальними розмірами файла в
   * `public/images/work/`.
   */
  cover: StaticImageData;
  /**
   * Alt-текст обкладинки. За замовчуванням порожній: обкладинка
   * декоративна, бо назва вже є в тексті посилання.
   * @default ""
   */
  coverAlt?: string;
  /**
   * Роль у проєкті. Показується внизу картки разом із роком.
   */
  role?: string;
  /**
   * Рік проєкту. Показується внизу картки разом із роллю.
   */
  year?: number;
  /**
   * Куди веде картка (сторінка кейсу).
   */
  href: string;
  /**
   * Розкладка: `stacked` — обкладинка над текстом; `wide` — від `lg`
   * обкладинка й текст поруч; `sheet` — «аркуш» із загнутим кутом,
   * кольоровим фоном і тегами; `sheet-wide` — такий самий «аркуш», але від
   * `lg` текст ліворуч, а обкладинка праворуч (для картки на всю ширину).
   * @default "stacked"
   */
  layout?: "stacked" | "wide" | "sheet" | "sheet-wide";
  /**
   * Фон «аркуша». Діє з `layout="sheet"` і `"sheet-wide"`.
   * @default "surface"
   */
  tone?: "surface" | "accent" | "ink";
  /**
   * Теги внизу «аркуша». Діє з `layout="sheet"` і `"sheet-wide"`.
   */
  tags?: string[];
  /**
   * Показати обкладинку на екрані ноутбука. Обкладинка — звичайний скріншот
   * сайту (приблизно 16:10), рамка ноутбука нерухома й лежить поверх.
   * Картка не малює сіру підкладку: екран на ширину вмісту картки, основання
   * (клавіатура) доходить до країв картки. Скріншот усередині екрана дрейфує
   * при скролі, як звичайна обкладинка. Діє з `layout="sheet"` і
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
 * Картка роботи: обкладинка, назва, короткий опис. Уся картка — одне
 * посилання. Кути `rounded-card`, обкладинка за пропорцією `aspect-cover`,
 * на обкладинці кругла іконка-стрілка (скло з `accent`, колір `accent-deep`).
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
