import Image from "next/image";
import { Badge } from "@/components/Badge";
import type { KitImage, KitPiece, UiKit } from "@/data/cases/types";
import { Reveal } from "../Reveal";
import { CaseCells } from "./CaseCells";
import { KitCard, Scrolling } from "./KitCard";

const colorGrid = {
  2: "grid grid-cols-2 gap-x-3 gap-y-4",
  3: "grid grid-cols-3 gap-x-3 gap-y-4",
};

function KitPicture({
  image,
  rounded = false,
  scrolls = false,
}: {
  image: KitImage;
  rounded?: boolean;
  scrolls?: boolean;
}) {
  // Whole class names only: Tailwind does not see one glued to a variable.
  const className = [
    "h-auto",
    scrolls ? "w-max max-w-none" : "w-full",
    rounded ? "rounded-card" : "",
    scrolls ? "md:w-full md:max-w-full" : "",
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <Image
      src={image.src}
      width={image.width}
      height={image.height}
      alt={image.alt}
      className={className}
    />
  );
}

function PieceCard({
  label,
  image,
  caption,
  wide,
  scrollLabel,
  rounded,
}: KitPiece) {
  const picture = (
    <KitPicture
      image={image}
      rounded={rounded}
      scrolls={Boolean(scrollLabel)}
    />
  );
  return (
    <KitCard label={label} wide={wide}>
      {scrollLabel ? (
        <Scrolling label={scrollLabel}>{picture}</Scrolling>
      ) : (
        picture
      )}
      {caption ? (
        <p className="font-text text-caption text-ink-muted">{caption}</p>
      ) : null}
    </KitCard>
  );
}

export function CaseUiKit({
  number,
  lead,
  colors,
  colorColumns,
  type,
  pieces,
  result,
  accessibility,
}: UiKit & { number: string }) {
  return (
    <article id="uikit" className="flex scroll-mt-section flex-col gap-6">
      <Reveal className="flex flex-col gap-4">
        <Badge>{`${number} · UI Kit & accessibility`}</Badge>
        <h2 className="font-display text-section text-ink md:text-display">
          The key pieces
        </h2>
        {lead ? (
          <p className="max-w-prose font-text text-body text-ink md:text-lead">
            {lead}
          </p>
        ) : null}
      </Reveal>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <KitCard label="Colour">
          <ul className={colorGrid[colorColumns]}>
            {colors.map((color) => (
              <li key={color.name} className="flex flex-col gap-2">
                <span
                  aria-hidden="true"
                  style={{ backgroundColor: color.value }}
                  className="block h-12 rounded-control border border-line"
                />
                <span className="font-text text-caption text-ink">
                  {color.name}
                </span>
              </li>
            ))}
          </ul>
        </KitCard>
        <KitCard label="Type">
          <div className="flex flex-col gap-2">
            <KitPicture image={type.image} rounded={type.rounded} />
            <p className="font-text text-caption text-ink-muted">
              {type.headingNote}
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <p className="font-text text-body text-ink">{type.sample}</p>
            <p className="font-text text-caption text-ink-muted">
              {type.textNote}
            </p>
          </div>
        </KitCard>
        {pieces.map((piece) => (
          <PieceCard key={piece.label} {...piece} />
        ))}
      </div>
      {result ? (
        <>
          <Reveal className="flex flex-col gap-4">
            <h3 className="font-display text-heading text-ink">Result</h3>
          </Reveal>
          <CaseCells cells={result} columns={2} />
        </>
      ) : null}
      <Reveal className="flex flex-col gap-4">
        <h3 className="font-display text-heading text-ink">Accessibility</h3>
      </Reveal>
      <CaseCells cells={accessibility} columns={2} />
    </article>
  );
}
