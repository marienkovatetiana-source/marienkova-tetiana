import Image from "next/image";
import type { StaticImageData } from "next/image";

export interface PortraitCardProps {
  /**
   * Portrait. Import the image from `assets`.
   */
  image: StaticImageData;
  /**
   * Alt text of the portrait.
   */
  alt: string;
  /**
   * Name on the plate at the bottom.
   */
  name: string;
  /**
   * Role under the name. Without it the plate shows only the name.
   */
  role?: string;
  /**
   * Card tilt. Turn it off when several photos stand side by side.
   * @default true
   */
  tilt?: boolean;
}

/**
 * A portrait card: photo in `aspect-portrait`, `tilt-card` tilt
 * (off with `tilt={false}`), a frosted glass plate with name and role.
 * Corners `rounded-card`. Leave room around it: a tilted card
 * goes past its frame.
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
