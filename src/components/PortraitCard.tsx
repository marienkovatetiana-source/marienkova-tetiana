import Image from "next/image";
import type { StaticImageData } from "next/image";

export interface PortraitCardProps {
  /**
   * Портрет. Імпортуй картинку з теки `assets`.
   */
  image: StaticImageData;
  /**
   * Alt-текст портрета.
   */
  alt: string;
  /**
   * Ім'я на плашці внизу.
   */
  name: string;
  /**
   * Роль під іменем. Без неї на плашці лишається тільки ім'я.
   */
  role?: string;
  /**
   * Нахил картки. Вимикай, коли кілька фото стоять поруч.
   * @default true
   */
  tilt?: boolean;
}

/**
 * Картка з портретом: фото за пропорцією `aspect-portrait`, нахил
 * `tilt-card` (вимикається `tilt={false}`), плашка з іменем і роллю з ефектом матового скла.
 * Кути `rounded-card`. Навколо потрібен запас місця: нахилена картка
 * виступає за свою рамку.
 */
export function PortraitCard({
  image,
  alt,
  name,
  role,
  tilt = true,
}: PortraitCardProps) {
  return (
    <figure
      className={`relative aspect-portrait w-full overflow-hidden rounded-card border border-line bg-surface ${tilt ? "tilt-card" : ""}`}
    >
      <Image
        src={image}
        alt={alt}
        fill
        priority
        sizes="(min-width: 1024px) 33vw, 100vw"
        className="object-cover object-top"
      />
      <figcaption className="absolute inset-x-3 bottom-3 flex flex-col gap-2 rounded-card border border-line bg-canvas/60 px-4 py-3 backdrop-blur-glass">
        <span className="font-display text-heading text-ink">{name}</span>
        {role ? (
          <span className="font-text text-caption text-ink-muted">{role}</span>
        ) : null}
      </figcaption>
    </figure>
  );
}
